import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, Calendar, Clock, MapPin, User } from "lucide-react";
import { getAllNews, getNewsBySlug } from "@/lib/content";
import { formatTanggalIndonesia, withBasePath } from "@/lib/utils";
import { ShareButtons } from "@/components/common/ShareButtons";
import { NewsCard } from "@/components/cards/NewsCard";

interface BeritaDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = await getAllNews();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: BeritaDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) {
    return { title: "Berita Tidak Ditemukan" };
  }

  const coverImageUrl = withBasePath(article.coverImage);

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
      images: [
        {
          url: coverImageUrl,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [coverImageUrl],
    },
  };
}

export default async function BeritaDetailPage({ params }: BeritaDetailPageProps) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) {
    notFound();
  }

  const allNews = await getAllNews();
  const related = allNews
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/berita"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-pks-orange transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Berita
      </Link>

      <header className="mt-6">
        <span className="inline-block rounded-full bg-pks-orange px-3 py-1 text-xs font-bold text-white">
          {article.category}
        </span>

        <h1 className="mt-3 text-2xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
          {article.title}
        </h1>

        <p className="mt-3 text-base leading-relaxed text-slate-600">
          {article.excerpt}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-4 border-y border-slate-200 py-3.5 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-pks-orange" />
            {article.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-pks-orange" />
            {formatTanggalIndonesia(article.publishedAt)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-pks-orange" />
            {article.readingTimeMinutes} menit baca
          </span>
          {article.dpcKecamatan && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-pks-orange" />
              Kec. {article.dpcKecamatan}
            </span>
          )}
        </div>
      </header>

      <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
        <Image
          src={withBasePath(article.coverImage)}
          alt={article.title}
          fill
          priority
          className="object-cover"
        />
      </div>

      <div className="prose-pks mt-8">
        <MDXRemote source={article.content} />
      </div>

      <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600"
            >
              #{tag}
            </span>
          ))}
        </div>
        <ShareButtons title={article.title} path={`/berita/${article.slug}`} />
      </div>

      {related.length > 0 && (
        <section className="mt-14 border-t border-slate-200 pt-10">
          <h2 className="text-xl font-bold text-slate-900">Berita Lainnya</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <NewsCard key={item.slug} article={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
