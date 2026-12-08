export type FeedBot = "dpp-pks" | "sukabumi";

export interface DppNewsItem {
  bot: FeedBot;
  title: string;
  link: string;
  summary: string;
  category: string;
  source: string;
  score: number;
  publishedAt: string;
  sentAt: string;
}

interface RawFeedItem {
  bot?: unknown;
  title?: unknown;
  link?: unknown;
  summary?: unknown;
  category?: unknown;
  source?: unknown;
  score?: unknown;
  published?: unknown;
  sent?: unknown;
}

const DEFAULT_DPP_FEED_URL =
  "https://raw.githubusercontent.com/15srocates-cmd/berita-dpp-pks/main/docs/data.json";
const DEFAULT_SUKABUMI_FEED_URL =
  "https://raw.githubusercontent.com/15srocates-cmd/news-agent/main/docs/data.json";

export const DAILY_QUOTA_DPP = 3;
export const DAILY_QUOTA_SUKABUMI = 2;

const CACHE_TTL_MS = 5 * 60 * 1000;

let cachedItems: DppNewsItem[] | null = null;
let cachedAt = 0;

function toDateOnly(value: string): string {
  const match = value.match(/^\d{4}-\d{2}-\d{2}/);
  return match ? match[0] : "";
}

export function normalizeFeedItems(rawList: unknown, bot: FeedBot): DppNewsItem[] {
  if (!Array.isArray(rawList)) return [];

  const seenLinks = new Set<string>();
  const items: DppNewsItem[] = [];

  for (const raw of rawList as RawFeedItem[]) {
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
        : bot === "sukabumi"
          ? "Media Sukabumi"
          : "Media Nasional";
    const score = typeof raw.score === "number" && Number.isFinite(raw.score) ? raw.score : 0;
    const publishedRaw = typeof raw.published === "string" ? raw.published.trim() : "";
    const sentRaw = typeof raw.sent === "string" ? raw.sent.trim() : "";

    items.push({
      bot,
      title,
      link,
      summary,
      category,
      source,
      score,
      publishedAt: toDateOnly(publishedRaw) || toDateOnly(sentRaw),
      sentAt: sentRaw || publishedRaw,
    });
  }

  return items;
}

/**
 * Ambil maksimal `maxPerDay` berita per hari (berdasarkan tanggal sent/published),
 * diprioritaskan dari skor tertinggi lalu waktu kirim terbaru.
 */
export function selectTopPerDay(items: DppNewsItem[], maxPerDay: number): DppNewsItem[] {
  const byDate = new Map<string, DppNewsItem[]>();

  for (const item of items) {
    const dayKey = toDateOnly(item.sentAt) || item.publishedAt || "unknown";
    const bucket = byDate.get(dayKey);
    if (bucket) {
      bucket.push(item);
    } else {
      byDate.set(dayKey, [item]);
    }
  }

  const selected: DppNewsItem[] = [];
  for (const bucket of byDate.values()) {
    bucket.sort((a, b) => b.score - a.score || b.sentAt.localeCompare(a.sentAt));
    selected.push(...bucket.slice(0, maxPerDay));
  }

  return selected;
}

/**
 * Gabungkan feed DPP (maks 3/hari) dan feed Sukabumi (maks 2/hari),
 * deduplikasi berdasarkan link, dan urutkan dari yang terbaru.
 */
export function buildDailyCuratedFeed(
  dppRaw: unknown,
  sukabumiRaw: unknown,
  dppPerDay = DAILY_QUOTA_DPP,
  sukabumiPerDay = DAILY_QUOTA_SUKABUMI
): DppNewsItem[] {
  const dppPicked = selectTopPerDay(normalizeFeedItems(dppRaw, "dpp-pks"), dppPerDay);
  const sukabumiPicked = selectTopPerDay(
    normalizeFeedItems(sukabumiRaw, "sukabumi"),
    sukabumiPerDay
  );

  const seenLinks = new Set<string>();
  const combined: DppNewsItem[] = [];

  for (const item of [...dppPicked, ...sukabumiPicked]) {
    if (seenLinks.has(item.link)) continue;
    seenLinks.add(item.link);
    combined.push(item);
  }

  return combined.sort((a, b) => {
    const dayA = toDateOnly(a.sentAt) || a.publishedAt;
    const dayB = toDateOnly(b.sentAt) || b.publishedAt;
    return (
      dayB.localeCompare(dayA) ||
      b.sentAt.localeCompare(a.sentAt) ||
      b.score - a.score
    );
  });
}

// Backwards-compatible alias
export function normalizeDppFeedItems(rawList: unknown): DppNewsItem[] {
  return normalizeFeedItems(rawList, "dpp-pks").sort((a, b) =>
    b.sentAt.localeCompare(a.sentAt)
  );
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 5000): Promise<unknown> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      next: { revalidate: 300 },
    });
    if (!response.ok) return [];
    return await response.json();
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

export async function getDppNews(limit?: number): Promise<DppNewsItem[]> {
  const now = Date.now();
  if (cachedItems && now - cachedAt < CACHE_TTL_MS) {
    return typeof limit === "number" ? cachedItems.slice(0, limit) : cachedItems;
  }

  const dppUrl = process.env.DPP_NEWS_FEED_URL || DEFAULT_DPP_FEED_URL;
  const sukabumiUrl = process.env.SUKABUMI_NEWS_FEED_URL || DEFAULT_SUKABUMI_FEED_URL;

  const [dppRaw, sukabumiRaw] = await Promise.all([
    fetchJsonWithTimeout(dppUrl),
    fetchJsonWithTimeout(sukabumiUrl),
  ]);

  const curated = buildDailyCuratedFeed(dppRaw, sukabumiRaw);

  if (curated.length > 0) {
    cachedItems = curated;
    cachedAt = now;
    return typeof limit === "number" ? curated.slice(0, limit) : curated;
  }

  return cachedItems
    ? typeof limit === "number"
      ? cachedItems.slice(0, limit)
      : cachedItems
    : [];
}
