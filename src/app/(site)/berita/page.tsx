import { Suspense } from "react";
import type { Metadata } from "next";
import { getAllNews } from "@/lib/content";
import { getDppNews } from "@/lib/dpp-feed";
import { NewsExplorer } from "@/components/sections/NewsExplorer";

export const metadata: Metadata = {
  title: "Berita & Kabar DPP PKS",
  description:
    "Kabar terbaru kegiatan DPD PKS Kota Sukabumi, Fraksi DPRD, pelayanan warga, serta pantauan Kabar DPP PKS.",
};

export default async function BeritaPage() {
  const [allNews, dppNews] = await Promise.all([getAllNews(), getDppNews()]);

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <p className="text-sm text-slate-500">Memuat daftar berita...</p>
        </div>
      }
    >
      <NewsExplorer articles={allNews} dppArticles={dppNews} />
    </Suspense>
  );
}
