import type { MetadataRoute } from "next";
import { productionOrigin } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const indexingEnabled = process.env.SITE_ROBOTS_INDEX !== "false";
  return {
    rules: {
      userAgent: "*",
      ...(indexingEnabled ? { allow: "/" } : { disallow: "/" }),
    },
    sitemap: `${productionOrigin()}/sitemap.xml`,
  };
}
