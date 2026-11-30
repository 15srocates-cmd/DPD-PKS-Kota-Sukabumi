import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, ExternalLink, FileText } from "lucide-react";
import { getPublications, getSiteSettings } from "@/lib/content";
import { formatTanggalIndonesia } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Publikasi & Info Publik",
  description:
    "Rilis pers, buletin pelayanan warga, dokumen publik DPD PKS Kota Sukabumi serta tautan unduhan resmi pusat.",
};

export default async function PublikasiPage() {
  const [publications, settings] = await Promise.all([
    getPublications(),
    getSiteSettings(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-pks-orange-soft px-3 py-1 text-xs font-bold text-pks-orange">
          <BookOpen className="h-3.5 w-3.5" />
          Keterbukaan Informasi &amp; Publikasi
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Publikasi &amp; Dokumen Resmi
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Rilis pers daerah, buletin kegiatan, serta panduan layanan publik DPD PKS Kota
          Sukabumi.
        </p>
      </div>

      {/* Publikasi Lokal */}
      <section className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {publications.map((pub) => {
          const isExternal = pub.fileUrl.startsWith("http");
          return (
            <div
              key={pub.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-pks-orange-soft px-3 py-1 text-xs font-bold text-pks-orange">
                    {pub.type}
                  </span>
                  <span className="text-xs text-slate-500">
                    {formatTanggalIndonesia(pub.publishedAt)}
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-bold text-slate-900">{pub.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{pub.summary}</p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                {isExternal ? (
                  <a
                    href={pub.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-pks-orange hover:underline"
                  >
                    <FileText className="h-4 w-4" />
                    Buka Dokumen
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <Link
                    href={pub.fileUrl}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-pks-orange hover:underline"
                  >
                    <FileText className="h-4 w-4" />
                    Lihat Dokumen &rarr;
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </section>

      {/* Sinkronisasi Dokumen Pusat pks.id */}
      <section className="mt-14 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900">
          Dokumen &amp; Atribut Resmi Pusat (DPP PKS)
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Untuk menjaga keselarasan dengan pusat, dokumen AD/ART, logo vektor resmi, serta
          mars dan hymne partai ditautkan langsung ke portal resmi DPP PKS.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={settings.centralLinks.downloads}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-pks-orange px-4 py-2.5 text-sm font-semibold text-white hover:bg-pks-orange-hover transition-colors"
          >
            Publikasi &amp; Unduhan pks.id
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={settings.centralLinks.mainPortal}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-pks-orange hover:text-pks-orange transition-colors"
          >
            Kunjungi Portal Pusat pks.id
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
