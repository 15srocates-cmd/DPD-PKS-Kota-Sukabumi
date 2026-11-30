import type { Metadata } from "next";
import Link from "next/link";
import { Landmark, MessageSquareHeart } from "lucide-react";
import { getFraksiMembers } from "@/lib/content";
import { DewanCard } from "@/components/cards/DewanCard";

export const metadata: Metadata = {
  title: "Fraksi PKS DPRD Kota Sukabumi",
  description:
    "Profil anggota Fraksi PKS DPRD Kota Sukabumi, daerah pemilihan, komisi, dan fokus advokasi kebijakan daerah.",
};

export default async function FraksiPage() {
  const members = await getFraksiMembers();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pks-orange-soft px-3 py-1 text-xs font-bold text-pks-orange">
            <Landmark className="h-3.5 w-3.5" />
            Legislatif Daerah
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Fraksi PKS DPRD Kota Sukabumi
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Mengawal aspirasi warga Kota Sukabumi di lembaga legislatif melalui fungsi
            anggaran, legislasi, dan pengawasan pelayanan publik.
          </p>
        </div>

        <Link
          href="/kontak"
          className="inline-flex items-center gap-2 self-start rounded-xl bg-pks-orange px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-pks-orange-hover transition-colors"
        >
          <MessageSquareHeart className="h-4 w-4" />
          Titip Aspirasi ke Fraksi
        </Link>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => (
          <DewanCard key={member.slug} member={member} />
        ))}
      </div>
    </div>
  );
}
