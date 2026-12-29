import { SITE } from "@/data/content";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE.url }, { url: `${SITE.url}/es` }];
}
