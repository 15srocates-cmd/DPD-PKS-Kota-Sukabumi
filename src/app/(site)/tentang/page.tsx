import type { Metadata } from "next";
import { CheckCircle2, Building2, Users } from "lucide-react";
import { getDpcDirectory, getSiteSettings } from "@/lib/content";
import { DpcDirectory } from "@/components/sections/DpcDirectory";

export const metadata: Metadata = {
  title: "Tentang Kami & Direktori 7 DPC",
  description:
    "Profil, visi misi, susunan pengurus DPD PKS Kota Sukabumi serta direktori kontak 7 DPC kecamatan se-Kota Sukabumi.",
};

export default async function TentangPage() {
  const [settings, branches] = await Promise.all([
    getSiteSettings(),
    getDpcDirectory(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-pks-orange-soft px-3 py-1 text-xs font-bold text-pks-orange">
          <Building2 className="h-3.5 w-3.5" />
          Profil Organisasi
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Tentang {settings.organizationName}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          {settings.description}
        </p>
      </div>

      {/* Visi & Misi */}
      <section className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-pks-orange/30 bg-pks-orange-soft/60 p-6 lg:col-span-5">
          <h2 className="text-lg font-bold text-slate-900">Visi Daerah</h2>
          <p className="mt-3 text-base leading-relaxed text-slate-800">{settings.vision}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          <h2 className="text-lg font-bold text-slate-900">Misi Pelayanan &amp; Advokasi</h2>
          <ul className="mt-4 space-y-3">
            {settings.missions.map((mission, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pks-orange" />
                <span>{mission}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pengurus Harian DPD */}
      <section className="mt-12">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-pks-orange" />
          <h2 className="text-2xl font-bold text-slate-900">Pengurus Harian DPD</h2>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {settings.officers.map((officer, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-pks-orange">
                {officer.role}
              </p>
              <p className="mt-1.5 text-base font-bold text-slate-900">{officer.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Direktori 7 DPC */}
      <section id="direktori-dpc" className="mt-14 border-t border-slate-200 pt-12">
        <DpcDirectory branches={branches} />
      </section>
    </div>
  );
}
