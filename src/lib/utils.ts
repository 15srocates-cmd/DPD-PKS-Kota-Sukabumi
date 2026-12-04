export function cn(...inputs: Array<string | undefined | null | false>): string {
  return inputs.filter(Boolean).join(" ");
}

const BULAN_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export function formatTanggalIndonesia(dateStr: string): string {
  const parts = dateStr.split("-");
  if (parts.length !== 3) {
    return dateStr;
  }
  const year = Number(parts[0]);
  const monthIndex = Number(parts[1]) - 1;
  const day = Number(parts[2]);

  if (
    Number.isNaN(year) ||
    Number.isNaN(monthIndex) ||
    Number.isNaN(day) ||
    monthIndex < 0 ||
    monthIndex > 11
  ) {
    return dateStr;
  }

  return `${day} ${BULAN_ID[monthIndex]} ${year}`;
}

export function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function sanitizePhoneForWa(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("0")) {
    return `62${digits.slice(1)}`;
  }
  return digits;
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = sanitizePhoneForWa(phone);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function formatAspirasiWhatsAppMessage(data: {
  name: string;
  kecamatan: string;
  contact: string;
  topic: string;
  message: string;
}): string {
  return [
    "*Aspirasi Warga — Web DPD PKS Kota Sukabumi*",
    `Nama: ${data.name}`,
    `Kecamatan: ${data.kecamatan}`,
    `Kontak: ${data.contact}`,
    `Topik: ${data.topic}`,
    `Pesan: ${data.message}`,
  ].join("\n");
}

/**
 * Tambahkan basePath (untuk deploy di subpath seperti GitHub Pages) ke URL
 * aset/gambar lokal. URL absolut (http/https/data) dibiarkan apa adanya.
 */
export function withBasePath(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (!base || !path) return path;
  if (/^(https?:|data:|blob:|#)/.test(path)) return path;
  if (path === base || path.startsWith(`${base}/`)) return path;
  return path.startsWith("/") ? `${base}${path}` : `${base}/${path}`;
}
