import type { MetadataRoute } from "next";
import { getAllNews, getFraksiMembers } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const [news, fraksi] = await Promise.all([getAllNews(), getFraksiMembers()]);

  const staticRoutes = [
    "",
    "/tentang",
    "/fraksi",
    "/berita",
    "/agenda",
    "/publikasi",
    "/kontak",
    "/gabung",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const newsRoutes = news.map((item) => ({
    url: `${baseUrl}/berita/${item.slug}`,
    lastModified: new Date(item.publishedAt),
  }));

  const fraksiRoutes = fraksi.map((member) => ({
    url: `${baseUrl}/fraksi/${member.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...newsRoutes, ...fraksiRoutes];
}
