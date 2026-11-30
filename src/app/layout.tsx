import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DPD PKS Kota Sukabumi | Bersama Melayani Warga",
    template: "%s | DPD PKS Kota Sukabumi",
  },
  description:
    "Portal resmi Dewan Pengurus Daerah Partai Keadilan Sejahtera (DPD PKS) Kota Sukabumi. Kabar pelayanan warga, Fraksi DPRD, agenda kegiatan, dan kanal aspirasi masyarakat.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "DPD PKS Kota Sukabumi",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-white text-slate-900 antialiased">{children}</body>
    </html>
  );
}
