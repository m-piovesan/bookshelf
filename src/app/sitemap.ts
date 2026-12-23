import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const languages = Object.fromEntries(
    routing.locales.map((locale) => [locale, `${siteUrl}/${locale}`])
  );

  return routing.locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    alternates: {
      languages,
    },
  }));
}
