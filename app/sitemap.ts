import type { MetadataRoute } from "next";
import { getPublicRoutes, SITE_URL } from "@/lib/framer-meta";

export default function sitemap(): MetadataRoute.Sitemap {
  return getPublicRoutes().map((route) => ({
    url: `${SITE_URL}${route === "/" ? "" : route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
