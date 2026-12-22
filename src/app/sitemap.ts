import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.SITE_URL;
  return siteUrl ? [{ url: new URL("/", siteUrl).href }] : [];
}
