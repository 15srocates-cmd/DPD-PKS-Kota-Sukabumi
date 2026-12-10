import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import {
  agendaSchema,
  dewanSchema,
  dpcSchema,
  newsFrontmatterSchema,
  publicationSchema,
  siteSettingsSchema,
  type AgendaItem,
  type DewanMember,
  type DpcBranch,
  type NewsDetail,
  type NewsSummary,
  type PublicationItem,
  type SiteSettings,
} from "./schemas";
import { estimateReadingTime } from "./utils";

const CONTENT_ROOT = path.join(process.cwd(), "content");

async function readDirectoryFiles(subDir: string, extension: string): Promise<string[]> {
  const dirPath = path.join(CONTENT_ROOT, subDir);
  try {
    const entries = await fs.readdir(dirPath, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile() && entry.name.endsWith(extension))
      .map((entry) => entry.name);
  } catch {
    return [];
  }
}

async function readJsonCollection<T>(
  subDir: string,
  schema: { parse: (input: unknown) => T }
): Promise<Array<T & { slug: string }>> {
  const files = await readDirectoryFiles(subDir, ".json");
  const items: Array<T & { slug: string }> = [];
  for (const file of files) {
    try {
      const slug = file.replace(/\.json$/, "");
      const raw = await fs.readFile(path.join(CONTENT_ROOT, subDir, file), "utf8");
      const parsed = schema.parse(JSON.parse(raw));
      items.push({ slug, ...parsed });
    } catch (error) {
      // Lewati file yang rusak/tidak lolos validasi agar satu entri bermasalah
      // tidak mematikan seluruh halaman (menghindari error 500).
      console.error(`[content] Melewati file tidak valid: ${subDir}/${file}`, error);
    }
  }
  return items;
}

export async function getAllNews(options?: {
  category?: string;
  query?: string;
  featuredOnly?: boolean;
  tag?: string;
}): Promise<NewsSummary[]> {
  const files = await readDirectoryFiles("berita", ".mdx");
  const list: NewsSummary[] = [];
  for (const file of files) {
    try {
      const slug = file.replace(/\.mdx$/, "");
      const raw = await fs.readFile(path.join(CONTENT_ROOT, "berita", file), "utf8");
      const { data, content } = matter(raw);
      const frontmatter = newsFrontmatterSchema.parse(data);
      list.push({
        slug,
        ...frontmatter,
        readingTimeMinutes: estimateReadingTime(content),
      });
    } catch (error) {
      // Lewati file berita yang tidak valid agar tidak mematikan seluruh halaman.
      console.error(`[content] Melewati file tidak valid: berita/${file}`, error);
    }
  }

  const sorted = list.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  return sorted.filter((item) => {
    if (options?.featuredOnly && !item.featured) {
      return false;
    }
    if (options?.category && item.category !== options.category) {
      return false;
    }
    if (options?.tag) {
      const targetTag = options.tag.toLowerCase();
      const matchesTag = item.tags.some((t) => t.toLowerCase() === targetTag);
      const matchesAuthor = item.author.toLowerCase().includes(targetTag);
      if (!matchesTag && !matchesAuthor) {
        return false;
      }
    }
    if (options?.query) {
      const q = options.query.trim().toLowerCase();
      if (q.length > 0) {
        const haystack = `${item.title} ${item.excerpt} ${item.category} ${item.tags.join(" ")}`.toLowerCase();
        if (!haystack.includes(q)) {
          return false;
        }
      }
    }
    return true;
  });
}

export async function getNewsBySlug(slug: string): Promise<NewsDetail | null> {
  const filePath = path.join(CONTENT_ROOT, "berita", `${slug}.mdx`);
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const { data, content } = matter(raw);
    const frontmatter = newsFrontmatterSchema.parse(data);
    return {
      slug,
      ...frontmatter,
      readingTimeMinutes: estimateReadingTime(content),
      content,
    };
  } catch {
    return null;
  }
}

export async function getAllAgendas(): Promise<AgendaItem[]> {
  const items = await readJsonCollection("agenda", agendaSchema);
  return items.sort((a, b) => a.eventDate.localeCompare(b.eventDate));
}

export async function getUpcomingAgendas(limit?: number, referenceDate?: string): Promise<AgendaItem[]> {
  const today = referenceDate ?? new Date().toISOString().slice(0, 10);
  const all = await getAllAgendas();
  const upcoming = all.filter((item) => item.eventDate >= today);
  return typeof limit === "number" ? upcoming.slice(0, limit) : upcoming;
}

export async function getPastAgendas(referenceDate?: string): Promise<AgendaItem[]> {
  const today = referenceDate ?? new Date().toISOString().slice(0, 10);
  const all = await getAllAgendas();
  return all.filter((item) => item.eventDate < today).reverse();
}

export async function getFraksiMembers(): Promise<DewanMember[]> {
  const items = await readJsonCollection("fraksi", dewanSchema);
  return items.sort((a, b) => a.dapil.localeCompare(b.dapil) || a.name.localeCompare(b.name));
}

export async function getFraksiMemberBySlug(slug: string): Promise<DewanMember | null> {
  const filePath = path.join(CONTENT_ROOT, "fraksi", `${slug}.json`);
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = dewanSchema.parse(JSON.parse(raw));
    return { slug, ...parsed };
  } catch {
    return null;
  }
}

export async function getDpcDirectory(): Promise<DpcBranch[]> {
  const items = await readJsonCollection("dpc", dpcSchema);
  return items.sort((a, b) => a.kecamatan.localeCompare(b.kecamatan));
}

export async function getPublications(): Promise<PublicationItem[]> {
  const items = await readJsonCollection("publikasi", publicationSchema);
  return items.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const raw = await fs.readFile(path.join(CONTENT_ROOT, "settings", "site.json"), "utf8");
  return siteSettingsSchema.parse(JSON.parse(raw));
}
