"use client";

import { useState } from "react";
import { MapPin, MessageCircle, Search, Clock, User } from "lucide-react";
import type { DpcBranch } from "@/lib/schemas";
import { buildWhatsAppUrl } from "@/lib/utils";

interface DpcDirectoryProps {
  branches: DpcBranch[];
}

export function DpcDirectory({ branches }: DpcDirectoryProps) {
  const [query, setQuery] = useState("");

  const filtered = branches.filter((branch) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      branch.kecamatan.toLowerCase().includes(q) ||
      branch.address.toLowerCase().includes(q) ||
      branch.chairperson.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Direktori 7 DPC Kecamatan Se-Kota Sukabumi
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Temukan titik layanan dan pengurus tingkat kecamatan terdekat dari lokasi Anda.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari kecamatan atau kelurahan..."
            aria-label="Cari DPC kecamatan"
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-pks-orange focus:outline-none focus:ring-2 focus:ring-pks-orange/20"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-600">
          Tidak ada DPC yang cocok dengan pencarian &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((branch) => {
            const waUrl = buildWhatsAppUrl(
              branch.whatsapp,
              `Assalamu'alaikum, saya warga Kec. ${branch.kecamatan} ingin menghubungi DPC PKS ${branch.kecamatan}.`
            );
            return (
              <div
                key={branch.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-pks-orange-soft px-3 py-1 text-xs font-bold text-pks-orange">
                      DPC Kec. {branch.kecamatan}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 shrink-0 text-slate-400" />
                      <span>
                        <strong className="text-slate-800">Ketua:</strong> {branch.chairperson}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      <span>{branch.address}</span>
                    </div>
                    {branch.scheduleInfo && (
                      <div className="flex items-start gap-2">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                        <span>{branch.scheduleInfo}</span>
                      </div>
                    )}
                  </div>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-600 hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Hubungi DPC {branch.kecamatan}
                </a>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
