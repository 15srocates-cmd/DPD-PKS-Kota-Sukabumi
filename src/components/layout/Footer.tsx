import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ArrowUpRight, MessageCircle } from "lucide-react";
import type { SiteSettings } from "@/lib/schemas";
import { buildWhatsAppUrl, withBasePath } from "@/lib/utils";

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const waHref = buildWhatsAppUrl(
    settings.whatsapp,
    "Assalamu'alaikum, saya ingin menghubungi Humas DPD PKS Kota Sukabumi."
  );

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="inline-flex rounded-xl bg-white px-3 py-2">
              <Image
                src={withBasePath("/images/logo-dpd-pks.svg")}
                alt={settings.organizationName}
                width={440}
                height={75}
                unoptimized
                className="h-10 w-auto"
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {settings.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Menu Utama
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/tentang" className="hover:text-pks-orange transition-colors">
                  Tentang DPD &amp; 7 DPC
                </Link>
              </li>
              <li>
                <Link href="/fraksi" className="hover:text-pks-orange transition-colors">
                  Fraksi DPRD Kota Sukabumi
                </Link>
              </li>
              <li>
                <Link href="/berita" className="hover:text-pks-orange transition-colors">
                  Berita &amp; Dokumentasi
                </Link>
              </li>
              <li>
                <Link href="/agenda" className="hover:text-pks-orange transition-colors">
                  Agenda Kegiatan
                </Link>
              </li>
              <li>
                <Link href="/publikasi" className="hover:text-pks-orange transition-colors">
                  Publikasi &amp; PPID
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-pks-orange transition-colors">
                  Kontak &amp; Aspirasi Warga
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Ekosistem Resmi PKS
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={settings.centralLinks.mainPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-pks-orange transition-colors"
                >
                  Portal DPP PKS (pks.id)
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={settings.centralLinks.registerMember}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-pks-orange transition-colors"
                >
                  Daftar Anggota (daftar.pks.id)
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={settings.centralLinks.joinVolunteer}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-pks-orange transition-colors"
                >
                  Platform Relawan (join.pks.id)
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={settings.centralLinks.centralFraksi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-pks-orange transition-colors"
                >
                  Fraksi PKS DPR RI
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={settings.centralLinks.downloads}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-pks-orange transition-colors"
                >
                  Unduh Atribut Resmi Pusat
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Sekretariat DPD
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pks-orange" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-pks-orange" />
                <span>{settings.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-pks-orange" />
                <a href={`mailto:${settings.email}`} className="hover:text-white transition-colors">
                  {settings.email}
                </a>
              </li>
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Humas DPD
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {settings.organizationName}. Seluruh hak cipta dilindungi.</p>
          <p>
            Mengacu pada standar identitas{" "}
            <a
              href={settings.centralLinks.mainPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-pks-orange underline"
            >
              pks.id
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
