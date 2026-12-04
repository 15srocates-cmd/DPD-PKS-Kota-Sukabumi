import { z } from "zod";

export const NEWS_CATEGORIES = [
  "Berita Daerah",
  "Pelayanan Masyarakat",
  "Fraksi DPRD",
  "Kepemudaan & Perempuan",
  "Opini",
] as const;

export const KECAMATAN_SUKABUMI = [
  "Cikole",
  "Citamiang",
  "Warudoyong",
  "Gunungpuyuh",
  "Lembursitu",
  "Cibeureum",
  "Baros",
] as const;

export const PUBLICATION_TYPES = [
  "Rilis Pers",
  "Buletin",
  "Dokumen Publik",
] as const;

export const newsFrontmatterSchema = z.object({
  title: z.string().min(5, "Judul berita minimal 5 karakter"),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal YYYY-MM-DD"),
  category: z.enum(NEWS_CATEGORIES),
  excerpt: z.string().min(10, "Ringkasan minimal 10 karakter"),
  coverImage: z.string().min(1, "Gambar sampul wajib diisi"),
  author: z.string().min(2).default("Humas DPD PKS Kota Sukabumi"),
  dpcKecamatan: z.string().optional(),
  featured: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
});

export type NewsFrontmatter = z.infer<typeof newsFrontmatterSchema>;

export interface NewsSummary extends NewsFrontmatter {
  slug: string;
  readingTimeMinutes: number;
}

export interface NewsDetail extends NewsSummary {
  content: string;
}

export const agendaSchema = z.object({
  title: z.string().min(3),
  eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  startTime: z.string().min(3),
  endTime: z.string().optional(),
  location: z.string().min(3),
  organizer: z.string().min(2),
  isPublic: z.boolean().default(true),
  summary: z.string().min(5),
  registrationLink: z.string().optional(),
});

export type AgendaData = z.infer<typeof agendaSchema>;

export interface AgendaItem extends AgendaData {
  slug: string;
}

export const dewanSchema = z.object({
  name: z.string().min(3),
  photo: z.string().min(1),
  dapil: z.string().min(3),
  commission: z.string().min(3),
  roleInFraksi: z.string().min(2),
  bio: z.string().min(10),
  focusIssues: z.array(z.string()).default([]),
  period: z.string().default("2024–2029"),
});

export type DewanData = z.infer<typeof dewanSchema>;

export interface DewanMember extends DewanData {
  slug: string;
}

export const dpcSchema = z.object({
  kecamatan: z.enum(KECAMATAN_SUKABUMI),
  chairperson: z.string().min(2),
  address: z.string().min(5),
  whatsapp: z.string().min(8),
  scheduleInfo: z.string().optional(),
});

export type DpcData = z.infer<typeof dpcSchema>;

export interface DpcBranch extends DpcData {
  slug: string;
}

export const publicationSchema = z.object({
  title: z.string().min(3),
  type: z.enum(PUBLICATION_TYPES),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  summary: z.string().min(10),
  fileUrl: z.string().min(1),
});

export type PublicationData = z.infer<typeof publicationSchema>;

export interface PublicationItem extends PublicationData {
  slug: string;
}

export const officerSchema = z.object({
  role: z.string().default(""),
  name: z.string().default(""),
});

export const siteSettingsSchema = z.object({
  organizationName: z.string().default("DPD PKS Kota Sukabumi"),
  tagline: z.string().default(""),
  description: z.string().default(""),
  address: z.string().default(""),
  phone: z.string().default(""),
  whatsapp: z.string().default(""),
  email: z.string().default(""),
  serviceHours: z.string().default(""),
  mapEmbedUrl: z.string().optional(),
  vision: z.string().default(""),
  missions: z.array(z.string()).default([]),
  officers: z.array(officerSchema).default([]),
  socials: z
    .object({
      instagram: z.string().optional(),
      facebook: z.string().optional(),
      youtube: z.string().optional(),
      x: z.string().optional(),
      tiktok: z.string().optional(),
    })
    .default({}),
  centralLinks: z.object({
    mainPortal: z.string().default("https://pks.id"),
    registerMember: z.string().default("https://daftar.pks.id"),
    joinVolunteer: z.string().default("https://join.pks.id"),
    centralFraksi: z.string().default("https://fraksi.pks.id"),
    downloads: z.string().default("https://pks.id/publikasi"),
  }),
});

export type SiteSettings = z.infer<typeof siteSettingsSchema>;

export const aspirasiInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter")
    .max(100, "Nama maksimal 100 karakter"),
  kecamatan: z.enum(KECAMATAN_SUKABUMI, {
    errorMap: () => ({ message: "Pilih kecamatan di Kota Sukabumi" }),
  }),
  contact: z
    .string()
    .trim()
    .min(6, "Masukkan nomor WhatsApp atau email yang dapat dihubungi")
    .max(100),
  topic: z
    .string()
    .trim()
    .min(3, "Pilih atau isi topik aspirasi")
    .max(100),
  message: z
    .string()
    .trim()
    .min(15, "Uraikan aspirasi Anda minimal 15 karakter")
    .max(2000, "Pesan maksimal 2000 karakter"),
  website: z.string().max(0, "Invalid submission").optional().default(""),
});

export type AspirasiInput = z.infer<typeof aspirasiInputSchema>;
