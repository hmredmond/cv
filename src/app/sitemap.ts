import type { MetadataRoute } from "next";
import { site } from "@/content/cv";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `${site.url}${site.basePath}`;
  return [
    { url: `${base}/`, lastModified: new Date(), priority: 1 },
    { url: `${base}/projects/`, lastModified: new Date(), priority: 0.6 },
  ];
}
