import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { siteConfig } from "@/lib/data/site";

const BASE_URL = siteConfig.url;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
