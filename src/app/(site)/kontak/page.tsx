import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getSiteSettings } from "@/lib/content";
import { buildWhatsAppUrl } from "@/lib/utils";
import { AspirasiForm } from "@/components/forms/AspirasiForm";

export const metadata: Metadata = {
  title: "Kontak & Kanal Aspirasi Warga",
  description:
    "Alamat sekretariat DPD PKS Kota Sukabumi, kontak WhatsApp Humas, jam layanan, dan formulir aspirasi masyarakat.",
};

export default async function KontakPage() {
  const settings = await getSiteSettings();
  const waHref = buildWhatsAppUrl(
    settings.whatsapp,
    "Assalamu'alaikum, saya ingin menghubungi sekretariat DPD PKS Kota Sukabumi."
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-pks-orange-soft px-3 py-1 text-xs font-bold text-pks-orange">
          Layanan &amp; Pengaduan Publik
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Kontak &amp; Kanal Aspirasi Warga
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Hubungi sekretariat kami atau sampaikan aspirasi, saran, dan keluhan lingkungan
          Anda untuk ditindaklanjuti oleh DPD maupun Fraksi PKS DPRD Kota Sukabumi.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Info Sekretariat */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900">Sekretariat DPD PKS Kota Sukabumi</h2>

            <ul className="mt-5 space-y-4 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-pks-orange" />
                <div>
                  <p className="font-semibold text-slate-900">Alamat Kantor</p>
                  <p className="mt-0.5">{settings.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-pks-orange" />
                <div>
                  <p className="font-semibold text-slate-900">Jam Layanan</p>
                  <p className="mt-0.5">{settings.serviceHours}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-pks-orange" />
                <div>
                  <p className="font-semibold text-slate-900">Telepon</p>
                  <p className="mt-0.5">{settings.phone}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-pks-orange" />
                <div>
                  <p className="font-semibold text-slate-900">Email Resmi</p>
                  <a href={`mailto:${settings.email}`} className="mt-0.5 block text-pks-orange hover:underline">
                    {settings.email}
                  </a>
                </div>
              </li>
            </ul>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Chat WhatsApp Humas DPD
            </a>
          </div>

          {settings.mapEmbedUrl && (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <iframe
                src={settings.mapEmbedUrl}
                title="Peta Sekretariat DPD PKS Kota Sukabumi"
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}
        </div>

        {/* Form Aspirasi Warga */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7 lg:p-8">
          <h2 className="text-xl font-bold text-slate-900">Formulir Aspirasi Warga</h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Data Anda hanya digunakan untuk tindak lanjut komunikasi dan pelayanan warga.
          </p>

          <div className="mt-6">
            <AspirasiForm whatsappNumber={settings.whatsapp} />
          </div>
        </div>
      </div>
    </div>
  );
}
