import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: true,
  },
  // Untuk deploy GitHub Pages di subpath (mis. /REPO): set NEXT_PUBLIC_BASE_PATH.
  // Lokal (tanpa env) tetap tanpa basePath/trailingSlash.
  ...(process.env.NEXT_PUBLIC_BASE_PATH
    ? {
        basePath: process.env.NEXT_PUBLIC_BASE_PATH,
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
