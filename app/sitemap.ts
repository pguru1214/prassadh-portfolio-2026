import type { MetadataRoute } from "next";
import { projects } from "../lib/home-data";
import { SITE_URL } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    ...projects
      .filter((p) => p.route)
      .map((p) => ({ url: `${SITE_URL}${p.route}`, lastModified, changeFrequency: "yearly" as const, priority: 0.8 })),
  ];
}
