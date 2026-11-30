import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, HeartHandshake, ShieldCheck, UserPlus } from "lucide-react";
import { getSiteSettings } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Gabung PKS & Relawan Kota Sukabumi",
  description:
    "Informasi pendaftaran anggota resmi PKS (daftar.pks.id) dan relawan pelayanan masyarakat (join.pks.id) untuk warga Kota Sukabumi.",
};

export default async function GabungPage() {
  const settings = await getSiteSettings();
  const waHelp = buildWhatsAppUrl(
    settings.whatsapp,
    "Assalamu'alaikum, saya warga Kota Sukabumi dan butuh panduan mendaftar sebagai anggota/relawan PKS."
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-pks-orange-soft px-3 py-1 text-xs font-bold text-pks-orange">
          <UserPlus className="h-3.5 w-3.5" />
          Pendaftaran Resmi
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Bergabung Bersama PKS Kota Sukabumi
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Untuk menjaga keamanan data pribadi dan sinkronisasi nasional, pendaftaran resmi
          anggota dan relawan terpusat melalui portal resmi DPP PKS. Setelah mendaftar,
          pengurus DPD/DPC Kota Sukabumi akan mendampingi proses verifikasi lokal Anda.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div>
            <div className="inline-flex rounded-xl bg-pks-orange-soft p-3 text-pks-orange">
              <UserPlus className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Daftar Anggota Resmi PKS
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Bagi warga Kota Sukabumi berusia minimal 17 tahun (atau sudah menikah) yang
              ingin bergabung menjadi anggota resmi melalui sistem terpusat{" "}
              <strong>daftar.pks.id</strong>.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pks-orange" />
                <span>Kartu Tanda Anggota (KTA) terintegrasi secara nasional.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pks-orange" />
                <span>Terhubung dengan pembinaan dan kegiatan DPC kecamatan domisili.</span>
              </li>
            </ul>
          </div>

          <a
            href={settings.centralLinks.registerMember}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-pks-orange px-5 py-3 text-sm font-semibold text-white hover:bg-pks-orange-hover transition-colors"
          >
            Buka daftar.pks.id
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div>
            <div className="inline-flex rounded-xl bg-slate-100 p-3 text-slate-800">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Platform Relawan (JOIN PKS)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Bagi simpatisan, pemuda, dan pegiat sosial yang ingin berkolaborasi dalam
              aksi kemanusiaan, UMKM, dan program pelayanan warga di Kota Sukabumi.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pks-orange" />
                <span>Berpartisipasi dalam aksi bakti sosial &amp; tanggap bencana lokal.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pks-orange" />
                <span>Akses informasi langsung kegiatan komunitas dan kepemudaan.</span>
              </li>
            </ul>
          </div>

          <a
            href={settings.centralLinks.joinVolunteer}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
          >
            Buka join.pks.id
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-pks-orange" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Butuh bantuan pendampingan pendaftaran di Kota Sukabumi?
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Anda juga dapat menghubungi admin DPD atau langsung mendatangi sekretariat DPC terdekat.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <a
            href={waHelp}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
          >
            Tanya via WhatsApp
          </a>
          <Link
            href="/tentang#direktori-dpc"
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-pks-orange transition-colors"
          >
            Lihat Alamat 7 DPC
          </Link>
        </div>
      </div>
    </div>
  );
}
