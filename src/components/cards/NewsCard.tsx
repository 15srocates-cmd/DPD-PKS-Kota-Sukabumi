import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock } from "lucide-react";
import type { NewsSummary } from "@/lib/schemas";
import { formatTanggalIndonesia, withBasePath } from "@/lib/utils";

interface NewsCardProps {
  article: NewsSummary;
}

export function NewsCard({ article }: NewsCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/berita/${article.slug}`} className="relative aspect-[16/9] overflow-hidden bg-slate-100">
        <Image
          src={withBasePath(article.coverImage)}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-pks-orange px-3 py-1 text-xs font-semibold text-white shadow-xs">
          {article.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-pks-orange" />
            {formatTanggalIndonesia(article.publishedAt)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {article.readingTimeMinutes} mnt baca
          </span>
        </div>

        <h3 className="mt-2.5 text-lg font-bold leading-snug text-slate-900 group-hover:text-pks-orange transition-colors">
          <Link href={`/berita/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
          {article.excerpt}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span className="truncate">{article.author}</span>
          <Link
            href={`/berita/${article.slug}`}
            className="font-semibold text-pks-orange hover:underline shrink-0"
          >
            Baca &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
