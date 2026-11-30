import type { Metadata } from "next";
import Link from "next/link";
import { Newspaper, Search } from "lucide-react";
import { getAllNews } from "@/lib/content";
import { NEWS_CATEGORIES } from "@/lib/schemas";
import { NewsCard } from "@/components/cards/NewsCard";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Berita & Dokumentasi Kegiatan",
  description:
    "Kabar terbaru kegiatan DPD PKS Kota Sukabumi, pelayanan warga, aktivitas Fraksi DPRD, dan opini daerah.",
};

interface BeritaPageProps {
  searchParams: Promise<{
    kategori?: string;
    q?: string;
    halaman?: string;
  }>;
}

const PAGE_SIZE = 6;

export default async function BeritaPage({ searchParams }: BeritaPageProps) {
  const { kategori, q, halaman } = await searchParams;
  const activeCategory =
    kategori && (NEWS_CATEGORIES as readonly string[]).includes(kategori)
      ? kategori
      : undefined;
  const searchQuery = q?.trim() || undefined;

  const filteredNews = await getAllNews({
    category: activeCategory,
    query: searchQuery,
  });

  const totalPages = Math.max(1, Math.ceil(filteredNews.length / PAGE_SIZE));
  const currentPage = Math.min(
    totalPages,
    Math.max(1, Number.parseInt(halaman || "1", 10) || 1)
  );
  const paginatedNews = filteredNews.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const buildFilterHref = (nextCategory?: string, nextPage = 1) => {
    const params = new URLSearchParams();
    if (nextCategory) params.set("kategori", nextCategory);
    if (searchQuery) params.set("q", searchQuery);
    if (nextPage > 1) params.set("halaman", String(nextPage));
    const qs = params.toString();
    return qs ? `/berita?${qs}` : "/berita";
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pks-orange-soft px-3 py-1 text-xs font-bold text-pks-orange">
            <Newspaper className="h-3.5 w-3.5" />
            Portal Kabar Daerah
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Berita &amp; Kegiatan DPD PKS Kota Sukabumi
          </h1>
          <p className="mt-2 text-base text-slate-600">
            Dokumentasi kegiatan pelayanan warga, rilis Fraksi DPRD, dan program daerah.
          </p>
        </div>

        <form action="/berita" method="GET" className="flex w-full gap-2 sm:w-auto">
          {activeCategory && (
            <input type="hidden" name="kategori" value={activeCategory} />
          )}
          <div className="relative flex-1 sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              name="q"
              defaultValue={searchQuery ?? ""}
              placeholder="Cari berita..."
              aria-label="Cari berita"
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 focus:border-pks-orange focus:outline-none focus:ring-2 focus:ring-pks-orange/20"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
          >
            Cari
          </button>
        </form>
      </div>

      {/* Filter Kategori */}
      <div className="mt-7 flex flex-wrap gap-2">
        <Link
          href={buildFilterHref(undefined, 1)}
          className={cn(
            "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
            !activeCategory
              ? "bg-pks-orange text-white"
              : "border border-slate-200 bg-white text-slate-700 hover:border-pks-orange hover:text-pks-orange"
          )}
        >
          Semua Kategori
        </Link>
        {NEWS_CATEGORIES.map((category) => (
          <Link
            key={category}
            href={buildFilterHref(category, 1)}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
              activeCategory === category
                ? "bg-pks-orange text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:border-pks-orange hover:text-pks-orange"
            )}
          >
            {category}
          </Link>
        ))}
      </div>

      {/* Daftar Berita */}
      {paginatedNews.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
          <p className="text-base font-semibold text-slate-800">
            Belum ada berita yang sesuai filter saat ini.
          </p>
          <Link
            href="/berita"
            className="mt-3 inline-block text-sm font-semibold text-pks-orange hover:underline"
          >
            Reset filter berita &rarr;
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {paginatedNews.map((article) => (
            <NewsCard key={article.slug} article={article} />
          ))}
        </div>
      )}

      {/* Paginasi */}
      {totalPages > 1 && (
        <nav
          aria-label="Navigasi halaman berita"
          className="mt-10 flex items-center justify-center gap-2"
        >
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNum) => (
            <Link
              key={pageNum}
              href={buildFilterHref(activeCategory, pageNum)}
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-semibold transition-colors",
                pageNum === currentPage
                  ? "bg-pks-orange text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-pks-orange hover:text-pks-orange"
              )}
            >
              {pageNum}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
