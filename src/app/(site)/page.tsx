import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Globe,
  Landmark,
  MapPin,
  MessageSquareHeart,
  Newspaper,
  Users,
} from "lucide-react";
import {
  getAllNews,
  getFraksiMembers,
  getSiteSettings,
  getUpcomingAgendas,
} from "@/lib/content";
import { getDppNews } from "@/lib/dpp-feed";
import { formatTanggalIndonesia, withBasePath } from "@/lib/utils";
import { NewsCard } from "@/components/cards/NewsCard";
import { DppNewsCard } from "@/components/cards/DppNewsCard";
import { AgendaCard } from "@/components/cards/AgendaCard";
import { DewanCard } from "@/components/cards/DewanCard";

export default async function HomePage() {
  const [allNews, agendas, fraksiMembers, settings, dppNews] = await Promise.all([
    getAllNews(),
    getUpcomingAgendas(3),
    getFraksiMembers(),
    getSiteSettings(),
    getDppNews(5),
  ]);

  const featuredNews = allNews.filter((item) => item.featured);
  const heroMain = featuredNews[0] ?? allNews[0];
  const heroSide = (featuredNews.length > 1 ? featuredNews.slice(1, 3) : allNews.slice(1, 3)).filter(
    (item) => item.slug !== heroMain?.slug
  );
  const latestNews = allNews.slice(0, 6);

  return (
    <div>
      {/* Hero Portal Berita */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-pks-orange-soft/60 to-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-pks-orange px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                {settings.organizationName}
              </span>
              <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                {settings.tagline}
              </h1>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/kontak"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:border-pks-orange hover:text-pks-orange transition-colors"
              >
                <MessageSquareHeart className="h-4 w-4 text-pks-orange" />
                Sampaikan Aspirasi
              </Link>
              <Link
                href="/gabung"
                className="inline-flex items-center gap-1.5 rounded-xl bg-pks-orange px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-pks-orange-hover transition-colors"
              >
                Gabung PKS
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {heroMain && (
            <div className="grid gap-6 lg:grid-cols-12">
              <Link
                href={`/berita/${heroMain.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-sm lg:col-span-8"
              >
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={withBasePath(heroMain.coverImage)}
                    alt={heroMain.title}
                    fill
                    priority
                    className="object-cover opacity-90 transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span className="rounded-full bg-pks-orange px-3 py-1 font-bold text-white">
                        {heroMain.category}
                      </span>
                      <span className="text-slate-200">
                        {formatTanggalIndonesia(heroMain.publishedAt)}
                      </span>
                    </div>
                    <h2 className="mt-3 text-xl font-extrabold leading-snug text-white sm:text-2xl lg:text-3xl group-hover:text-orange-200 transition-colors">
                      {heroMain.title}
                    </h2>
                    <p className="mt-2 hidden line-clamp-2 text-sm text-slate-200 sm:block">
                      {heroMain.excerpt}
                    </p>
                  </div>
                </div>
              </Link>

              <div className="flex flex-col gap-4 lg:col-span-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
                    Sorotan Pilihan
                  </h2>
                  <Link href="/berita" className="text-xs font-semibold text-pks-orange hover:underline">
                    Semua Berita &rarr;
                  </Link>
                </div>

                {heroSide.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/berita/${item.slug}`}
                    className="group flex flex-1 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-pks-orange/50 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-pks-orange">{item.category}</span>
                        <span className="text-slate-500">
                          {formatTanggalIndonesia(item.publishedAt)}
                        </span>
                      </div>
                      <h3 className="mt-2 text-base font-bold leading-snug text-slate-900 group-hover:text-pks-orange transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {item.excerpt}
                      </p>
                    </div>
                    <span className="mt-3 text-xs font-semibold text-pks-orange">
                      Baca selengkapnya &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Akses Cepat Layanan Digital (Adaptasi Ekosistem pks.id) */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/kontak"
            className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-pks-orange hover:shadow-sm transition-all"
          >
            <div className="rounded-xl bg-pks-orange-soft p-2.5 text-pks-orange">
              <MessageSquareHeart className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Aspirasi Warga</h3>
              <p className="mt-1 text-xs text-slate-600">
                Sampaikan aduan &amp; usulan pembangunan lingkungan Anda.
              </p>
            </div>
          </Link>

          <Link
            href="/tentang#direktori-dpc"
            className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-pks-orange hover:shadow-sm transition-all"
          >
            <div className="rounded-xl bg-pks-orange-soft p-2.5 text-pks-orange">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">7 DPC Kecamatan</h3>
              <p className="mt-1 text-xs text-slate-600">
                Temukan alamat &amp; kontak layanan PKS di kecamatan Anda.
              </p>
            </div>
          </Link>

          <a
            href={settings.centralLinks.registerMember}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-pks-orange hover:shadow-sm transition-all"
          >
            <div className="rounded-xl bg-pks-orange-soft p-2.5 text-pks-orange">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h3 className="inline-flex items-center gap-1 text-sm font-bold text-slate-900">
                Daftar Anggota
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Pendaftaran anggota resmi melalui portal daftar.pks.id.
              </p>
            </div>
          </a>

          <Link
            href="/fraksi"
            className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-pks-orange hover:shadow-sm transition-all"
          >
            <div className="rounded-xl bg-pks-orange-soft p-2.5 text-pks-orange">
              <Landmark className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Fraksi DPRD Kota</h3>
              <p className="mt-1 text-xs text-slate-600">
                Kenali wakil Anda dan fokus advokasi kebijakan daerah.
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Berita Terbaru */}
      <section className="border-t border-slate-100 bg-slate-50/70 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-pks-orange">
                <Newspaper className="h-4 w-4" />
                Kabar Sukabumi
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Berita &amp; Kegiatan Terbaru
              </h2>
            </div>
            <Link
              href="/berita"
              className="inline-flex items-center gap-1 text-sm font-semibold text-pks-orange hover:underline"
            >
              Lihat semua berita
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestNews.map((article) => (
              <NewsCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Fraksi DPRD Kota Sukabumi */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-pks-orange">
                <Landmark className="h-4 w-4" />
                Legislatif Daerah
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Fraksi PKS DPRD Kota Sukabumi
              </h2>
            </div>
            <Link
              href="/fraksi"
              className="inline-flex items-center gap-1 text-sm font-semibold text-pks-orange hover:underline"
            >
              Seluruh anggota fraksi
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {fraksiMembers.slice(0, 3).map((member) => (
              <DewanCard key={member.slug} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Agenda Mendatang */}
      <section className="border-t border-slate-100 bg-slate-50/70 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-pks-orange">
                <Calendar className="h-4 w-4" />
                Jadwal Terdekat
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Agenda Kegiatan DPD &amp; DPC
              </h2>
            </div>
            <Link
              href="/agenda"
              className="inline-flex items-center gap-1 text-sm font-semibold text-pks-orange hover:underline"
            >
              Lihat semua agenda
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {agendas.length === 0 ? (
            <p className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-600">
              Belum ada agenda mendatang yang dijadwalkan.
            </p>
          ) : (
            <div className="mt-7 grid gap-6 md:grid-cols-3">
              {agendas.map((agenda) => (
                <AgendaCard key={agenda.slug} agenda={agenda} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Kabar DPP PKS */}
      {dppNews.length > 0 && (
        <section className="border-t border-slate-100 py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-pks-orange">
                  <Globe className="h-4 w-4" />
                  Update Harian Otomatis (3 DPP &amp; 2 Sukabumi)
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Kabar DPP &amp; Pantauan Media
                </h2>
              </div>
              <Link
                href="/berita?tab=dpp"
                className="inline-flex items-center gap-1 text-sm font-semibold text-pks-orange hover:underline"
              >
                Lihat semua Kabar DPP
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-7 grid gap-6 md:grid-cols-3">
              {dppNews.map((item) => (
                <DppNewsCard key={item.link} item={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
