import { Suspense } from "react";
import type { Metadata } from "next";
import { getAllNews } from "@/lib/content";
import { NewsExplorer } from "@/components/sections/NewsExplorer";

export const metadata: Metadata = {
  title: "Berita & Dokumentasi Kegiatan",
  description:
    "Kabar terbaru kegiatan DPD PKS Kota Sukabumi, pelayanan warga, aktivitas Fraksi DPRD, dan opini daerah.",
};

export default async function BeritaPage() {
  const allNews = await getAllNews();

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <p className="text-sm text-slate-500">Memuat daftar berita...</p>
        </div>
      }
    >
      <NewsExplorer articles={allNews} />
    </Suspense>
  );
}
