import { describe, expect, it } from "vitest";
import {
  getAllAgendas,
  getAllNews,
  getDpcDirectory,
  getFraksiMembers,
  getPastAgendas,
  getPublications,
  getSiteSettings,
  getUpcomingAgendas,
} from "../content";
import { aspirasiInputSchema } from "../schemas";
import { buildDailyCuratedFeed, normalizeDppFeedItems } from "../dpp-feed";
import {
  buildWhatsAppUrl,
  formatAspirasiWhatsAppMessage,
  formatTanggalIndonesia,
  sanitizePhoneForWa,
  withBasePath,
} from "../utils";

describe("Seed Content & Schema Integrity", () => {
  it("loads and validates site settings", async () => {
    const settings = await getSiteSettings();
    expect(settings.organizationName).toContain("Kota Sukabumi");
    expect(settings.centralLinks.registerMember).toBe("https://daftar.pks.id");
    expect(settings.centralLinks.joinVolunteer).toBe("https://join.pks.id");
  });

  it("loads all 7 DPC branches in Kota Sukabumi", async () => {
    const branches = await getDpcDirectory();
    expect(branches).toHaveLength(7);
    expect(branches.map((b) => b.kecamatan)).toContain("Cikole");
    expect(branches.map((b) => b.kecamatan)).toContain("Baros");
  });

  it("loads fraksi members and news sorted descending by date", async () => {
    const [members, news] = await Promise.all([getFraksiMembers(), getAllNews()]);
    expect(members.length).toBeGreaterThanOrEqual(3);
    expect(news.length).toBeGreaterThanOrEqual(5);

    for (let i = 1; i < news.length; i += 1) {
      expect(news[i - 1].publishedAt >= news[i].publishedAt).toBe(true);
    }
  });

  it("filters news by category and search query", async () => {
    const fraksiNews = await getAllNews({ category: "Fraksi DPRD" });
    expect(fraksiNews.length).toBeGreaterThan(0);
    expect(fraksiNews.every((item) => item.category === "Fraksi DPRD")).toBe(true);

    const searchResult = await getAllNews({ query: "UMKM" });
    expect(searchResult.length).toBeGreaterThan(0);
  });

  it("splits upcoming and past agendas based on reference date", async () => {
    const [all, upcoming, past] = await Promise.all([
      getAllAgendas(),
      getUpcomingAgendas(undefined, "2026-11-28"),
      getPastAgendas("2026-11-28"),
    ]);

    expect(all.length).toBeGreaterThanOrEqual(4);
    expect(upcoming.every((item) => item.eventDate >= "2026-11-28")).toBe(true);
    expect(past.every((item) => item.eventDate < "2026-11-28")).toBe(true);
  });

  it("loads publications", async () => {
    const pubs = await getPublications();
    expect(pubs.length).toBeGreaterThanOrEqual(3);
  });
});

describe("Aspirasi Validation & Helpers", () => {
  it("accepts valid aspirasi payload and rejects honeypot spam", () => {
    const valid = aspirasiInputSchema.safeParse({
      name: "Warga Sukabumi",
      kecamatan: "Cikole",
      contact: "081234567890",
      topic: "UMKM & Lapangan Kerja",
      message: "Mohon pendampingan pengurusan NIB untuk pelaku usaha kuliner di Cikole.",
      website: "",
    });
    expect(valid.success).toBe(true);

    const spam = aspirasiInputSchema.safeParse({
      name: "Bot",
      kecamatan: "Cikole",
      contact: "081234567890",
      topic: "Lainnya",
      message: "Pesan spam panjang lebih dari lima belas karakter",
      website: "http://spam.example",
    });
    expect(spam.success).toBe(false);
  });

  it("formats Indonesian dates and WhatsApp URLs correctly", () => {
    expect(formatTanggalIndonesia("2026-11-24")).toBe("24 November 2026");
    expect(sanitizePhoneForWa("0812-3456-7890")).toBe("6281234567890");
    expect(buildWhatsAppUrl("081234567890", "Halo Sukabumi")).toContain(
      "https://wa.me/6281234567890?text="
    );

    const waText = formatAspirasiWhatsAppMessage({
      name: "Budi",
      kecamatan: "Cikole",
      contact: "081234567890",
      topic: "Layanan Kesehatan",
      message: "Mohon layanan posyandu keliling.",
    });
    expect(waText).toContain("Nama: Budi");
    expect(waText).toContain("Kecamatan: Cikole");
    expect(waText).toContain("Topik: Layanan Kesehatan");
  });

  it("prefixes local paths with NEXT_PUBLIC_BASE_PATH without double-prefixing", () => {
    const prev = process.env.NEXT_PUBLIC_BASE_PATH;
    try {
      process.env.NEXT_PUBLIC_BASE_PATH = "/DPD-PKS-Kota-Sukabumi";
      expect(withBasePath("/images/hero.jpg")).toBe("/DPD-PKS-Kota-Sukabumi/images/hero.jpg");
      expect(withBasePath("/DPD-PKS-Kota-Sukabumi/berita/test")).toBe(
        "/DPD-PKS-Kota-Sukabumi/berita/test"
      );
      expect(withBasePath("https://pks.id/logo.png")).toBe("https://pks.id/logo.png");
    } finally {
      if (prev === undefined) {
        delete process.env.NEXT_PUBLIC_BASE_PATH;
      } else {
        process.env.NEXT_PUBLIC_BASE_PATH = prev;
      }
    }
  });

  it("normalizes, deduplicates, and sorts DPP feed items", () => {
    const items = normalizeDppFeedItems([
      {
        title: "Berita Lama",
        link: "https://example.com/1",
        summary: "Ringkasan lama",
        category: "Politik",
        source: "Media A",
        published: "2026-12-01T10:00:00+00:00",
        sent: "2026-12-01T12:00:00+00:00",
      },
      {
        title: "Berita Terbaru",
        link: "https://example.com/2",
        summary: "Ringkasan baru",
        category: "Kebijakan",
        source: "Media B",
        published: "2026-12-08T01:00:00+00:00",
        sent: "2026-12-08T02:00:00+00:00",
      },
      {
        title: "Duplikat",
        link: "https://example.com/2",
      },
      {
        title: "Link Tidak Valid",
        link: "javascript:alert(1)",
      },
    ]);

    expect(items).toHaveLength(2);
    expect(items[0].title).toBe("Berita Terbaru");
    expect(items[0].publishedAt).toBe("2026-12-08");
    expect(items[1].title).toBe("Berita Lama");
  });

  it("curates max 3 DPP and 2 Sukabumi items per day prioritized by score", () => {
    const dppRaw = [
      { title: "DPP 1", link: "https://example.com/d1", score: 5, sent: "2026-12-08T01:00:00Z" },
      { title: "DPP 2", link: "https://example.com/d2", score: 9, sent: "2026-12-08T02:00:00Z" },
      { title: "DPP 3", link: "https://example.com/d3", score: 8, sent: "2026-12-08T03:00:00Z" },
      { title: "DPP 4", link: "https://example.com/d4", score: 7, sent: "2026-12-08T04:00:00Z" },
      { title: "DPP 5", link: "https://example.com/d5", score: 3, sent: "2026-12-08T05:00:00Z" },
    ];
    const skbRaw = [
      { title: "SKB 1", link: "https://example.com/s1", score: 4, sent: "2026-12-08T01:00:00Z" },
      { title: "SKB 2", link: "https://example.com/s2", score: 10, sent: "2026-12-08T02:00:00Z" },
      { title: "SKB 3", link: "https://example.com/s3", score: 8, sent: "2026-12-08T03:00:00Z" },
      { title: "SKB 4", link: "https://example.com/s4", score: 6, sent: "2026-12-08T04:00:00Z" },
    ];

    const curated = buildDailyCuratedFeed(dppRaw, skbRaw);
    expect(curated).toHaveLength(5);

    const dppTitles = curated.filter((i) => i.bot === "dpp-pks").map((i) => i.title);
    const skbTitles = curated.filter((i) => i.bot === "sukabumi").map((i) => i.title);

    expect(dppTitles).toHaveLength(3);
    expect(dppTitles).toEqual(expect.arrayContaining(["DPP 2", "DPP 3", "DPP 4"]));
    expect(skbTitles).toHaveLength(2);
    expect(skbTitles).toEqual(expect.arrayContaining(["SKB 2", "SKB 3"]));
  });
});
