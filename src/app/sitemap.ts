
import type { MetadataRoute } from "next";

import { routing } from "@/i18n/routing";
import { getJournalArticles } from "@/lib/journal";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://kelly-akplogan.online"
).replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = routing.locales;
  const articles = getJournalArticles("fr");

  const staticRoutes = ["", "/journal"];

  const entries: MetadataRoute.Sitemap = [];

  for (const route of staticRoutes) {
    const languages = Object.fromEntries(
      locales.map((locale) => [
        locale,
        `${siteUrl}/${locale}${route}`,
      ])
    );

    for (const locale of locales) {
      entries.push({
        url: `${siteUrl}/${locale}${route}`,
        alternates: {
          languages: {
            ...languages,
            "x-default": `${siteUrl}/fr${route}`,
          },
        },
        changeFrequency: route === "" ? "monthly" : "weekly",
        priority: route === "" ? 1 : 0.8,
      });
    }
  }

  for (const article of articles) {
    const languages = Object.fromEntries(
      locales.map((locale) => [
        locale,
        `${siteUrl}/${locale}/journal/${article.slug}`,
      ])
    );

    for (const locale of locales) {
      entries.push({
        url: `${siteUrl}/${locale}/journal/${article.slug}`,
        alternates: {
          languages: {
            ...languages,
            "x-default": `${siteUrl}/fr/journal/${article.slug}`,
          },
        },
        changeFrequency: "yearly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
