import Link from "next/link";
import { Calendar, Clock, MapPin, Users } from "lucide-react";
import type { AgendaItem } from "@/lib/schemas";
import { formatTanggalIndonesia } from "@/lib/utils";

interface AgendaCardProps {
  agenda: AgendaItem;
  isPast?: boolean;
}

export function AgendaCard({ agenda, isPast = false }: AgendaCardProps) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pks-orange-soft px-3 py-1 text-xs font-semibold text-pks-orange">
            <Calendar className="h-3.5 w-3.5" />
            {formatTanggalIndonesia(agenda.eventDate)}
          </span>
          <span
            className={
              isPast
                ? "rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600"
                : agenda.isPublic
                ? "rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700"
                : "rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700"
            }
          >
            {isPast ? "Selesai" : agenda.isPublic ? "Terbuka untuk Umum" : "Internal / Undangan"}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold text-slate-900">{agenda.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{agenda.summary}</p>
      </div>

      <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 shrink-0 text-pks-orange" />
          <span>
            {agenda.startTime}
            {agenda.endTime ? ` – ${agenda.endTime}` : ""}
          </span>
        </div>
        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pks-orange" />
          <span>{agenda.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Users className="h-3.5 w-3.5 shrink-0 text-pks-orange" />
          <span>Penyelenggara: {agenda.organizer}</span>
        </div>

        {agenda.registrationLink && !isPast && (
          <div className="pt-2">
            <Link
              href={agenda.registrationLink}
              className="inline-flex items-center text-xs font-semibold text-pks-orange hover:underline"
            >
              Informasi &amp; Pendaftaran &rarr;
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
