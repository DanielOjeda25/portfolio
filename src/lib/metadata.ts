import { CONTENT, SITE, type Locale } from "@/data/content";
import type { Metadata } from "next";

export function pageMetadata(locale: Locale): Metadata {
  const { title, description } = CONTENT[locale].meta;
  const path = locale === "es" ? "/es" : "/";
  return {
    title,
    description,
    alternates: { canonical: path, languages: { en: "/", es: "/es", "x-default": "/" } },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE.name,
      locale: locale === "es" ? "es_AR" : "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
