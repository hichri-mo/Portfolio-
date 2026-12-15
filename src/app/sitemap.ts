import { DATA } from "@/data/resume";
import { routing } from "@/i18n/routing";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, `${DATA.url}/${l}/`])
  );
  return routing.locales.map((locale) => ({
    url: `${DATA.url}/${locale}/`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: locale === routing.defaultLocale ? 1 : 0.9,
    alternates: { languages },
  }));
}
