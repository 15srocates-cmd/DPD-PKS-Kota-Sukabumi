export interface DppNewsItem {
  title: string;
  link: string;
  summary: string;
  category: string;
  source: string;
  publishedAt: string;
  sentAt: string;
}

interface RawDppNewsItem {
  title?: unknown;
  link?: unknown;
  summary?: unknown;
  category?: unknown;
  source?: unknown;
  published?: unknown;
  sent?: unknown;
}

const DEFAULT_DPP_FEED_URL =
  "https://raw.githubusercontent.com/15srocates-cmd/berita-dpp-pks/main/docs/data.json";
const CACHE_TTL_MS = 5 * 60 * 1000;

let cachedItems: DppNewsItem[] | null = null;
let cachedAt = 0;

function toDateOnly(value: string): string {
  const match = value.match(/^\d{4}-\d{2}-\d{2}/);
  return match ? match[0] : "";
}

export function normalizeDppFeedItems(rawList: unknown): DppNewsItem[] {
  if (!Array.isArray(rawList)) return [];

  const seenLinks = new Set<string>();
  const items: DppNewsItem[] = [];

  for (const raw of rawList as RawDppNewsItem[]) {
    const title = typeof raw?.title === "string" ? raw.title.trim() : "";
    const link = typeof raw?.link === "string" ? raw.link.trim() : "";
    if (!title || !link || !/^https?:\/\//.test(link) || seenLinks.has(link)) {
      continue;
    }
    seenLinks.add(link);

    const summary = typeof raw.summary === "string" ? raw.summary.trim() : "";
    const category =
      typeof raw.category === "string" && raw.category.trim()
        ? raw.category.trim()
        : "Lainnya";
    const source =
      typeof raw.source === "string" && raw.source.trim()
        ? raw.source.trim()
        : "Media Nasional";
    const publishedRaw = typeof raw.published === "string" ? raw.published.trim() : "";
    const sentRaw = typeof raw.sent === "string" ? raw.sent.trim() : "";

    items.push({
      title,
      link,
      summary,
      category,
      source,
      publishedAt: toDateOnly(publishedRaw) || toDateOnly(sentRaw),
      sentAt: sentRaw || publishedRaw,
    });
  }

  return items.sort((a, b) => b.sentAt.localeCompare(a.sentAt));
}

export async function getDppNews(limit?: number): Promise<DppNewsItem[]> {
  const now = Date.now();
  if (cachedItems && now - cachedAt < CACHE_TTL_MS) {
    return typeof limit === "number" ? cachedItems.slice(0, limit) : cachedItems;
  }

  const feedUrl = process.env.DPP_NEWS_FEED_URL || DEFAULT_DPP_FEED_URL;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(feedUrl, {
      signal: controller.signal,
      next: { revalidate: 300 },
    });
    if (!response.ok) {
      return cachedItems
        ? typeof limit === "number"
          ? cachedItems.slice(0, limit)
          : cachedItems
        : [];
    }

    const data: unknown = await response.json();
    const normalized = normalizeDppFeedItems(data);
    cachedItems = normalized;
    cachedAt = now;
    return typeof limit === "number" ? normalized.slice(0, limit) : normalized;
  } catch {
    return cachedItems
      ? typeof limit === "number"
        ? cachedItems.slice(0, limit)
        : cachedItems
      : [];
  } finally {
    clearTimeout(timeout);
  }
}
