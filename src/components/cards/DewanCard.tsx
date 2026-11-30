import Link from "next/link";
import Image from "next/image";
import type { DewanMember } from "@/lib/schemas";
import { withBasePath } from "@/lib/utils";

interface DewanCardProps {
  member: DewanMember;
}

export function DewanCard({ member }: DewanCardProps) {
  return (
    <Link
      href={`/fraksi/${member.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative aspect-[5/4] overflow-hidden bg-slate-100">
        <Image
          src={withBasePath(member.photo)}
          alt={member.name}
          fill
          className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute bottom-3 left-3 rounded-lg bg-slate-900/85 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-xs">
          {member.roleInFraksi}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-pks-orange">{member.dapil}</p>
        <h3 className="mt-1 text-lg font-bold text-slate-900 group-hover:text-pks-orange transition-colors">
          {member.name}
        </h3>
        <p className="mt-1 text-xs font-medium text-slate-500">{member.commission}</p>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
          {member.bio}
        </p>
        <span className="mt-4 text-xs font-semibold text-pks-orange group-hover:underline">
          Lihat Profil &amp; Fokus Advokasi &rarr;
        </span>
      </div>
    </Link>
  );
}
