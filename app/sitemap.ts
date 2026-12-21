
import type { MetadataRoute } from "next";

const articles = [
  "technology-changing-our-lives",
  "importance-of-continuous-learning",
  "understanding-the-digital-economy",
  "ideas-shaping-tomorrow",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://the-knowledge-rose.vercel.app";

  const staticPages = [
    "",
    "/blog",
    "/rreth-nesh",
    "/kontakt",
    "/privatesia",
  ];

  return [
    ...staticPages.map((page) => ({
      url: `${baseUrl}${page}`,
      lastModified: new Date(),
    })),

    ...articles.map((slug) => ({
      url: `${baseUrl}/blog/${slug}`,
      lastModified: new Date(),
    })),
  ];
}
