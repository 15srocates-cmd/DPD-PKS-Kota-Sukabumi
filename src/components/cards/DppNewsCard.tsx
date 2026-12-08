import { ArrowUpRight, Calendar, Globe } from "lucide-react";
import type { DppNewsItem } from "@/lib/dpp-feed";
import { formatTanggalIndonesia } from "@/lib/utils";

interface DppNewsCardProps {
  item: DppNewsItem;
}

export function DppNewsCard({ item }: DppNewsCardProps) {
  const showSummary =
    item.summary.length > 0 &&
    item.summary.toLowerCase() !== item.title.toLowerCase();
  const isSukabumi = item.bot === "sukabumi";

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-pks-orange/50 hover:shadow-md">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={
                isSukabumi
                  ? "rounded-full bg-sky-50 px-2.5 py-0.5 font-semibold text-sky-700"
                  : "rounded-full bg-pks-orange-soft px-2.5 py-0.5 font-semibold text-pks-orange"
              }
            >
              {isSukabumi ? "Sukabumi" : "DPP PKS"}
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-600">
              {item.category}
            </span>
          </div>
          {item.publishedAt && (
            <span className="inline-flex items-center gap-1 text-slate-500">
              <Calendar className="h-3.5 w-3.5" />
              {formatTanggalIndonesia(item.publishedAt)}
            </span>
          )}
        </div>

        <h3 className="mt-3 text-base font-bold leading-snug text-slate-900 group-hover:text-pks-orange transition-colors">
          <a href={item.link} target="_blank" rel="noopener noreferrer">
            {item.title}
          </a>
        </h3>

        {showSummary && (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
            {item.summary}
          </p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5 text-xs">
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-500 truncate">
          <Globe className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          {item.source}
        </span>
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 font-semibold text-pks-orange hover:underline"
        >
          Baca sumber
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}
