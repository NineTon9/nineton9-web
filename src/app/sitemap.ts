import type { MetadataRoute } from "next";
import { productionOrigin } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = productionOrigin();
  return origin
    ? [{ url: `${origin}/`, changeFrequency: "weekly", priority: 1 }]
    : [];
}
