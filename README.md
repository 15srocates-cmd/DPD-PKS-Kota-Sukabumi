# DPD PKS Kota Sukabumi

Portal web resmi **Dewan Pengurus Daerah Partai Keadilan Sejahtera (DPD PKS) Kota Sukabumi**.

> "Bersama Melayani Warga Kota Sukabumi"

- **Repo:** https://github.com/15srocates-cmd/DPD-PKS-Kota-Sukabumi

---

## Tentang

Situs informasi program daerah, kabar pelayanan masyarakat, kinerja Fraksi DPRD, agenda kegiatan, serta kanal aspirasi warga di Kota Sukabumi — meliputi 7 DPC kecamatan.

## Teknologi

| Komponen | Teknologi |
|---|---|
| Framework | Next.js 16 (App Router, React 19) |
| CMS | Keystatic |
| Konten | MDX + JSON (`gray-matter`) |
| Styling | Tailwind CSS 4 + `lucide-react` |
| Validasi | Zod |
| Test / Lint | Vitest / ESLint 9 |

## Struktur direktori

```
├── content/            # Semua isi situs (MDX & JSON)
│   ├── settings/       # Profil DPD, visi-misi, pengurus, kontak
│   ├── berita/         # Artikel berita (MDX)
│   ├── agenda/         # Jadwal kegiatan
│   ├── fraksi/         # Profil anggota Fraksi DPRD
│   ├── dpc/            # Direktori 7 DPC kecamatan
│   └── publikasi/      # Buletin, rilis pers, dokumen
├── public/images/      # Gambar & logo
├── src/app/            # Halaman (App Router)
├── src/lib/            # Logika baca konten & validasi skema
├── scripts/            # Skrip export statis
├── draft/              # Draft HTML multi-halaman (untuk presentasi)
├── draft-web.html      # Draft satu file (scroll panjang)
└── draft-tabs.html     # Draft satu file (navigasi tab)
```

## Menjalankan secara lokal

Prasyarat: **Node.js 20+**.

```bash
npm install       # install dependensi (pertama kali)
npm run dev       # jalankan server pengembangan → http://localhost:3000
```

## Mengelola konten

Konten tersimpan sebagai file teks di `content/` — cukup edit lalu commit.

**Cara 1 — Langsung edit file** (teks):

- Berita: `content/berita/*.mdx` (judul, kategori, ringkasan di *frontmatter*, isi di badan MDX).
- Agenda, fraksi, DPC, publikasi, pengaturan: file `*.json` di folder masing-masing.

**Cara 2 — Via CMS (UI)**:

Saat `npm run dev` aktif, buka **http://localhost:3000/keystatic** untuk mengelola konten lewat antarmuka tanpa menyentuh kode.

> Catatan: nama pengurus, alamat, dan foto saat ini masih **contoh/placeholder** — perbarui lewat salah satu cara di atas.

### Menambah/mengganti foto

1. Simpan file gambar ke `public/images/`.
2. Perbarui referensinya di `content/` (field `coverImage` untuk berita, `photo` untuk fraksi).

## Build & deploy

### Export statis (lokal)

```bash
npm run export:static
```

Menghasilkan folder `out/` berisi seluruh situs sebagai HTML statis, tanpa mengubah kode sumber.

### Deploy ke VPS (Disarankan)

Menjalankan aplikasi langsung di VPS (Node.js 20+) membuat seluruh fitur berjalan penuh, termasuk **endpoint `/api/aspirasi`** dan **CMS `/keystatic`**.

1. Salin `.env.example` menjadi `.env` dan sesuaikan nilai `NEXT_PUBLIC_SITE_URL` (domain resmi Anda) serta konfigurasi Keystatic/webhook.
2. Jalankan build dan server produksi:

```bash
npm ci
npm run build
npm start        # berjalan di port 3000 (kelola dengan PM2 atau systemd)
```

3. Pasang reverse proxy (Nginx / Caddy) dengan HTTPS (Let's Encrypt) menuju `http://127.0.0.1:3000`.

### Script tersedia

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server pengembangan |
| `npm run build` | Build produksi |
| `npm start` | Jalankan hasil build |
| `npm run export:static` | Export statis ke `out/` |
| `npm run lint` | Cek kualitas kode |
| `npm test` | Jalankan unit test |

## Draft presentasi

Tiga versi draft untuk bahan review pengurus (HTML mandiri, bisa dibuka langsung di browser):

| File | Sifat |
|---|---|
| `draft-web.html` | Satu file, semua bagian berjejer (scroll) |
| `draft-tabs.html` | Satu file, navigasi tab (seperti situs multi-halaman) |
| `draft/` | Multi-halaman terpisah (buka `draft/index.html`) |

## Catatan mode statis vs VPS

- **VPS (Node.js server):** seluruh fitur aktif penuh, termasuk **CMS admin (`/keystatic`)** dan **API form aspirasi (`/api/aspirasi`)**.
- **Static export (`npm run export:static`):** hanya menyajikan file statis di `out/` (tanpa `/keystatic` dan `/api/aspirasi`; form aspirasi otomatis *fallback* ke validasi klien + WhatsApp).
