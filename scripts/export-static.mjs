#!/usr/bin/env node
/**
 * Static export untuk DPD PKS Kota Sukabumi.
 *
 * Menghasilkan folder `out/` (HTML/CSS/JS/aset statis) tanpa mengubah sumber
 * secara permanen. Selama build, skrip ini:
 *   1. Menyalakan `output: "export"` di next.config.ts (sementara),
 *   2. Menyembunyikan route khusus server (`api/`, `keystatic/`) dengan rename,
 *   3. Menandai route metadata dinamis (robots/sitemap/berita) sebagai static,
 *   4. Menjalankan `next build`,
 *   5. Mengembalikan SEMUA file persis seperti semula (byte-identik).
 *
 * Pemakaian:
 *   npm run export:static
 */

import { execSync } from "node:child_process";
import {
  existsSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/** Path relatif ke root proyek; folder ini dikecualikan dari export. */
const SERVER_ONLY_FOLDERS = ["src/app/api", "src/app/keystatic"];

/**
 * Edit sementara: `anchor` diganti `insert`, lalu dikembalikan.
 * Keduanya harus unik di dalam file masing-masing.
 */
const EDITS = [
  {
    file: "next.config.ts",
    anchor: 'const nextConfig: NextConfig = {\n  images: {',
    insert: 'const nextConfig: NextConfig = {\n  output: "export",\n  images: {',
  },
  {
    file: "src/app/robots.ts",
    anchor: 'import type { MetadataRoute } from "next";',
    insert:
      'import type { MetadataRoute } from "next";\n\nexport const dynamic = "force-static";',
  },
  {
    file: "src/app/sitemap.ts",
    anchor: 'import { getAllNews, getFraksiMembers } from "@/lib/content";',
    insert:
      'import { getAllNews, getFraksiMembers } from "@/lib/content";\n\nexport const dynamic = "force-static";',
  },
  {
    file: "src/app/(site)/berita/page.tsx",
    anchor: "export const metadata: Metadata = {",
    insert: 'export const dynamic = "force-static";\nexport const metadata: Metadata = {',
  },
];

function toLf(text) {
  return text.replace(/\r\n/g, "\n");
}

function resolve(file) {
  return join(root, file);
}

function readNorm(file) {
  return toLf(readFileSync(resolve(file), "utf8"));
}

function writeNorm(file, text) {
  // Pertahankan line-ending asli (LF/CRLF) agar sumber tetap identik.
  const raw = readFileSync(resolve(file), "utf8");
  const eol = raw.includes("\r\n") ? "\r\n" : "\n";
  writeFileSync(resolve(file), eol === "\n" ? text : text.replace(/\n/g, "\r\n"));
}

function patchFile({ file, anchor, insert }) {
  const norm = readNorm(file);
  const a = toLf(anchor);
  const ins = toLf(insert);
  if (!norm.includes(a)) {
    throw new Error(`Anchor tidak ditemukan di ${file} — file mungkin sudah berubah.`);
  }
  if (norm.includes(ins)) {
    throw new Error(`File ${file} tampak sudah di-patch (sisa proses sebelumnya?).`);
  }
  writeNorm(file, norm.replace(a, ins));
}

function unpatchFile({ file, anchor, insert }) {
  const norm = readNorm(file);
  const a = toLf(anchor);
  const ins = toLf(insert);
  if (norm.includes(ins)) {
    writeNorm(file, norm.replace(ins, a));
  }
}

function hiddenPath(rel) {
  return rel.replace("src/app/", "src/app/_");
}

function hideServerFolders() {
  for (const rel of SERVER_ONLY_FOLDERS) {
    const src = resolve(rel);
    const dest = resolve(hiddenPath(rel));
    if (existsSync(src)) renameSync(src, dest);
  }
}

function restoreServerFolders() {
  for (const rel of SERVER_ONLY_FOLDERS) {
    const hidden = resolve(hiddenPath(rel));
    const src = resolve(rel);
    if (existsSync(hidden) && !existsSync(src)) renameSync(hidden, src);
  }
}

function applyPatches() {
  for (const edit of EDITS) patchFile(edit);
  hideServerFolders();
}

function restorePatches() {
  for (const edit of EDITS) unpatchFile(edit);
  restoreServerFolders();
}

async function isDevServerRunning() {
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 800);
    await fetch("http://localhost:3000", { signal: ctl.signal });
    clearTimeout(timer);
    return true;
  } catch {
    return false;
  }
}

function run(cmd) {
  console.log(`\n$ ${cmd}`);
  execSync(cmd, { cwd: root, stdio: "inherit" });
}

/**
 * Hapus direktori dengan retry (mengatasi lock sementara: antivirus, server
 * statis yang masih menyajikan `out`, atau Explorer yang membukanya).
 */
function removeDir(rel) {
  const target = resolve(rel);
  if (!existsSync(target)) return;
  try {
    rmSync(target, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  } catch (err) {
    if (err.code === "EPERM" || err.code === "EBUSY") {
      throw new Error(
        `Tidak bisa menghapus "${rel}" (sedang dipakai proses lain).\n` +
          "  Tutup server statis/terminal yang membuka folder `out` lalu ulangi."
      );
    }
    throw err;
  }
}

async function main() {
  if (await isDevServerRunning()) {
    console.error(
      "\n✗ Dev server (http://localhost:3000) masih berjalan.\n" +
        "  Hentikan dulu agar `.next` tidak korup, lalu jalankan ulang skrip ini."
    );
    process.exit(1);
  }

  let built = false;
  try {
    console.log("→ Menerapkan perubahan sementara…");
    applyPatches();

    // Bersihkan hasil lama agar tidak tercampur artefak usang.
    removeDir("out");
    removeDir(".next");

    run("npm run build");
    built = true;
  } finally {
    // Selalu kembalikan sumber, berhasil maupun gagal.
    console.log("\n→ Mengembalikan sumber asli…");
    restorePatches();
    removeDir(".next");
  }

  if (built) {
    console.log("\n✓ Static export selesai → folder `out/`");
    console.log("  Deploy `out/` ke hosting statis mana pun (Netlify, GitHub Pages, Nginx, dll).");
  }
}

main().catch((err) => {
  console.error("\n✗ Gagal:", err.message);
  process.exit(1);
});
