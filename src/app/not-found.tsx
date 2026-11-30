import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <span className="rounded-full bg-pks-orange-soft px-3.5 py-1 text-xs font-bold text-pks-orange">
        404 — Halaman Tidak Ditemukan
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-slate-900">
        Maaf, halaman yang Anda cari tidak tersedia.
      </h1>
      <p className="mt-3 text-sm text-slate-600">
        Tautan mungkin sudah berubah atau halaman telah dipindahkan. Silakan kembali ke
        beranda atau telusuri berita terbaru.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-pks-orange px-5 py-2.5 text-sm font-semibold text-white hover:bg-pks-orange-hover transition-colors"
        >
          Ke Beranda
        </Link>
        <Link
          href="/berita"
          className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-pks-orange transition-colors"
        >
          Lihat Berita
        </Link>
      </div>
    </div>
  );
}
