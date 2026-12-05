import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/framer-meta";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/sandbox", "/home11-18", "/ARCHIVE/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
