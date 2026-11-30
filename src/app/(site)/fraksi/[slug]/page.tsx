import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Landmark, MessageSquareHeart } from "lucide-react";
import { getAllNews, getFraksiMemberBySlug, getFraksiMembers } from "@/lib/content";
import { NewsCard } from "@/components/cards/NewsCard";
import { withBasePath } from "@/lib/utils";

interface FraksiDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const members = await getFraksiMembers();
  return members.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }: FraksiDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = await getFraksiMemberBySlug(slug);
  if (!member) {
    return { title: "Anggota Fraksi Tidak Ditemukan" };
  }
  return {
    title: `${member.name} — Fraksi PKS DPRD`,
    description: member.bio,
  };
}

export default async function FraksiDetailPage({ params }: FraksiDetailPageProps) {
  const { slug } = await params;
  const member = await getFraksiMemberBySlug(slug);
  if (!member) {
    notFound();
  }

  const relatedNews = await getAllNews({ tag: member.name });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/fraksi"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-pks-orange transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Daftar Fraksi DPRD
      </Link>

      <div className="mt-6 grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs md:grid-cols-12 md:p-8">
        <div className="md:col-span-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100">
            <Image
              src={withBasePath(member.photo)}
              alt={member.name}
              fill
              className="object-cover object-top"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between md:col-span-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-pks-orange px-3 py-1 text-xs font-bold text-white">
                {member.roleInFraksi}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                Periode {member.period}
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {member.name}
            </h1>

            <div className="mt-3 space-y-1 text-sm text-slate-600">
              <p className="inline-flex items-center gap-2 font-semibold text-pks-orange">
                <Landmark className="h-4 w-4" />
                {member.dapil}
              </p>
              <p>{member.commission}</p>
            </div>

            <p className="mt-4 text-base leading-relaxed text-slate-700">{member.bio}</p>

            {member.focusIssues.length > 0 && (
              <div className="mt-6">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                  Fokus Advokasi &amp; Program
                </h2>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {member.focusIssues.map((issue, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pks-orange" />
                      <span>{issue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5">
            <Link
              href="/kontak"
              className="inline-flex items-center gap-2 rounded-xl bg-pks-orange px-4 py-2.5 text-sm font-semibold text-white hover:bg-pks-orange-hover transition-colors"
            >
              <MessageSquareHeart className="h-4 w-4" />
              Sampaikan Aspirasi ke {member.dapil}
            </Link>
          </div>
        </div>
      </div>

      {relatedNews.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-slate-900">
            Kabar &amp; Aktivitas Terkait
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {relatedNews.map((article) => (
              <NewsCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
