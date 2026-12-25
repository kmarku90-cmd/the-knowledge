
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: [
      "https://koloseum.net/sitemap.xml",
      "https://koloseum.net/sitemap-news.xml",
    ],
  };
}
