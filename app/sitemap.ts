import type { MetadataRoute } from "next";
import { allPackages as packages } from "@/data/packages";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    ...packages.map((p) => ({ url: `${site.url}/packages/${p.slug}/`, changeFrequency: "monthly" as const, priority: 0.9 })),
  ];
}
