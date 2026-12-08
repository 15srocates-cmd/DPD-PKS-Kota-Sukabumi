"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Globe, Newspaper, Search } from "lucide-react";
import { NEWS_CATEGORIES, type NewsSummary } from "@/lib/schemas";
import type { DppNewsItem } from "@/lib/dpp-feed";
import { NewsCard } from "@/components/cards/NewsCard";
import { DppNewsCard } from "@/components/cards/DppNewsCard";
import { cn } from "@/lib/utils";

interface NewsExplorerProps {
  articles: NewsSummary[];
  dppArticles: DppNewsItem[];
}

type NewsTab = "dpd" | "dpp";

const DPD_PAGE_SIZE = 6;
const DPP_PAGE_SIZE = 9;

export function NewsExplorer({ articles, dppArticles }: NewsExplorerProps) {
  const searchParams = useSearchParams();

  const dppCategories = useMemo(
    () =>
      Array.from(new Set(dppArticles.map((item) => item.category).filter(Boolean))).sort(),
    [dppArticles]
  );

  const initialTab: NewsTab = searchParams.get("tab") === "dpp" ? "dpp" : "dpd";

  const [activeTab, setActiveTab] = useState<NewsTab>(initialTab);
  const [activeCategory, setActiveCategory] = useState<string | undefined>(() => {
    const kat = searchParams.get("kategori");
    if (!kat) return undefined;
    const validList =
      initialTab === "dpp" ? dppCategories : (NEWS_CATEGORIES as readonly string[]);
    return validList.includes(kat) ? kat : undefined;
  });
  const [searchInput, setSearchInput] = useState<string>(
    () => searchParams.get("q")?.trim() ?? ""
  );
  const [searchQuery, setSearchQuery] = useState<string>(
    () => searchParams.get("q")?.trim() ?? ""
  );
  const [requestedPage, setRequestedPage] = useState<number>(() =>
    Math.max(1, Number.parseInt(searchParams.get("halaman") || "1", 10) || 1)
  );

  const syncUrl = (
    nextTab: NewsTab,
    nextCategory?: string,
    nextQuery = "",
    nextPage = 1
  ) => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (nextTab === "dpp") params.set("tab", "dpp");
    if (nextCategory) params.set("kategori", nextCategory);
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    if (nextPage > 1) params.set("halaman", String(nextPage));
    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  };

  const filteredDpdNews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((item) => {
      if (activeCategory && item.category !== activeCategory) {
        return false;
      }
      if (q) {
        const haystack = [
          item.title,
          item.excerpt,
          item.category,
          item.author,
          item.dpcKecamatan ?? "",
          ...item.tags,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  }, [articles, activeCategory, searchQuery]);

  const filteredDppNews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dppArticles.filter((item) => {
      if (activeCategory && item.category !== activeCategory) {
        return false;
      }
      if (q) {
        const haystack = [item.title, item.summary, item.category, item.source]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  }, [dppArticles, activeCategory, searchQuery]);

  const pageSize = activeTab === "dpp" ? DPP_PAGE_SIZE : DPD_PAGE_SIZE;
  const totalCount = activeTab === "dpp" ? filteredDppNews.length : filteredDpdNews.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const currentPage = Math.min(totalPages, Math.max(1, requestedPage));

  const paginatedDpdNews = filteredDpdNews.slice(
    (currentPage - 1) * DPD_PAGE_SIZE,
    currentPage * DPD_PAGE_SIZE
  );
  const paginatedDppNews = filteredDppNews.slice(
    (currentPage - 1) * DPP_PAGE_SIZE,
    currentPage * DPP_PAGE_SIZE
  );

  const visibleCategories =
    activeTab === "dpp" ? dppCategories : (NEWS_CATEGORIES as readonly string[]);

  const handleTabChange = (nextTab: NewsTab) => {
    setActiveTab(nextTab);
    setActiveCategory(undefined);
    setSearchInput("");
    setSearchQuery("");
    setRequestedPage(1);
    syncUrl(nextTab, undefined, "", 1);
  };

  const handleCategoryChange = (nextCategory?: string) => {
    setActiveCategory(nextCategory);
    setRequestedPage(1);
    syncUrl(activeTab, nextCategory, searchQuery, 1);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    setSearchQuery(trimmed);
    setRequestedPage(1);
    syncUrl(activeTab, activeCategory, trimmed, 1);
  };

  const handlePageChange = (nextPage: number) => {
    setRequestedPage(nextPage);
    syncUrl(activeTab, activeCategory, searchQuery, nextPage);
  };

  const handleReset = () => {
    setActiveCategory(undefined);
    setSearchInput("");
    setSearchQuery("");
    setRequestedPage(1);
    syncUrl(activeTab, undefined, "", 1);
  };

  const pageNumbers = useMemo(() => {
    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, start + 4);
    const adjustedStart = Math.max(1, end - 4);
    return Array.from({ length: end - adjustedStart + 1 }, (_, i) => adjustedStart + i);
  }, [currentPage, totalPages]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pks-orange-soft px-3 py-1 text-xs font-bold text-pks-orange">
            {activeTab === "dpp" ? (
              <>
                <Globe className="h-3.5 w-3.5" />
                Pantauan Berita Nasional
              </>
            ) : (
              <>
                <Newspaper className="h-3.5 w-3.5" />
                Portal Kabar Daerah
              </>
            )}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            {activeTab === "dpp"
              ? "Kabar DPP & Pantauan Sukabumi"
              : "Berita & Kegiatan DPD PKS Kota Sukabumi"}
          </h1>
          <p className="mt-2 text-base text-slate-600">
            {activeTab === "dpp"
              ? "Update otomatis setiap hari dari berbagai media massa (kurasi maks. 3 berita DPP PKS dan 2 berita Sukabumi per hari)."
              : "Dokumentasi kegiatan pelayanan warga, rilis Fraksi DPRD, dan program daerah Kota Sukabumi."}
          </p>
        </div>

        <form onSubmit={handleSearchSubmit} className="flex w-full gap-2 sm:w-auto">
          <div className="relative flex-1 sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              name="q"
              value={searchInput}
              onChange={(e) => {
                const next = e.target.value;
                setSearchInput(next);
                if (next === "") {
                  setSearchQuery("");
                  setRequestedPage(1);
                  syncUrl(activeTab, activeCategory, "", 1);
                }
              }}
              placeholder={activeTab === "dpp" ? "Cari kabar DPP..." : "Cari berita..."}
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

      {/* Switch Tab: Kabar DPD vs Kabar DPP */}
      <div
        className="mt-7 inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1"
        role="tablist"
        aria-label="Sumber berita"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "dpd"}
          onClick={() => handleTabChange("dpd")}
          className={cn(
            "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all",
            activeTab === "dpd"
              ? "bg-white text-pks-orange shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          )}
        >
          <Newspaper className="h-4 w-4" />
          Kabar DPD Sukabumi
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
            {articles.length}
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "dpp"}
          onClick={() => handleTabChange("dpp")}
          className={cn(
            "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all",
            activeTab === "dpp"
              ? "bg-white text-pks-orange shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          )}
        >
          <Globe className="h-4 w-4" />
          Kabar DPP
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
            {dppArticles.length}
          </span>
        </button>
      </div>

      {/* Filter Kategori */}
      {visibleCategories.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter kategori berita">
          <button
            type="button"
            onClick={() => handleCategoryChange(undefined)}
            aria-pressed={!activeCategory}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
              !activeCategory
                ? "bg-pks-orange text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:border-pks-orange hover:text-pks-orange"
            )}
          >
            Semua Kategori
          </button>
          {visibleCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryChange(category)}
              aria-pressed={activeCategory === category}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
                activeCategory === category
                  ? "bg-pks-orange text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-pks-orange hover:text-pks-orange"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {/* Daftar Berita */}
      {totalCount === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
          <p className="text-base font-semibold text-slate-800">
            Belum ada berita yang sesuai filter saat ini.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-3 inline-block text-sm font-semibold text-pks-orange hover:underline"
          >
            Reset filter berita &rarr;
          </button>
        </div>
      ) : activeTab === "dpp" ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {paginatedDppNews.map((item) => (
            <DppNewsCard key={item.link} item={item} />
          ))}
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {paginatedDpdNews.map((article) => (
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
          {currentPage > 1 && (
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-pks-orange hover:text-pks-orange transition-colors"
            >
              &larr; Sebelumnya
            </button>
          )}
          {pageNumbers.map((pageNum) => (
            <button
              key={pageNum}
              type="button"
              onClick={() => handlePageChange(pageNum)}
              aria-current={pageNum === currentPage ? "page" : undefined}
              className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-semibold transition-colors",
                pageNum === currentPage
                  ? "bg-pks-orange text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-pks-orange hover:text-pks-orange"
              )}
            >
              {pageNum}
            </button>
          ))}
          {currentPage < totalPages && (
            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:border-pks-orange hover:text-pks-orange transition-colors"
            >
              Berikutnya &rarr;
            </button>
          )}
        </nav>
      )}
    </div>
  );
}
