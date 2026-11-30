import type { Metadata } from "next";
import { Calendar } from "lucide-react";
import { getPastAgendas, getUpcomingAgendas } from "@/lib/content";
import { AgendaCard } from "@/components/cards/AgendaCard";

export const metadata: Metadata = {
  title: "Agenda Kegiatan",
  description:
    "Jadwal kegiatan terbuka, bakti sosial, reses Fraksi DPRD, dan agenda resmi DPD & DPC PKS Kota Sukabumi.",
};

export default async function AgendaPage() {
  const [upcoming, past] = await Promise.all([
    getUpcomingAgendas(),
    getPastAgendas(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-pks-orange-soft px-3 py-1 text-xs font-bold text-pks-orange">
          <Calendar className="h-3.5 w-3.5" />
          Jadwal Kegiatan
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Agenda DPD &amp; DPC Kota Sukabumi
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Informasi jadwal kegiatan pelayanan warga, dialog publik, serta agenda resmi
          DPD dan 7 DPC se-Kota Sukabumi.
        </p>
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-900">Agenda Mendatang</h2>
        {upcoming.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
            Belum ada agenda mendatang yang tercatat.
          </p>
        ) : (
          <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((agenda) => (
              <AgendaCard key={agenda.slug} agenda={agenda} />
            ))}
          </div>
        )}
      </section>

      {past.length > 0 && (
        <section className="mt-14 border-t border-slate-200 pt-10">
          <h2 className="text-xl font-bold text-slate-900">Arsip Kegiatan Selesai</h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {past.map((agenda) => (
              <AgendaCard key={agenda.slug} agenda={agenda} isPast />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
