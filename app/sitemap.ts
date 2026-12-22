
import type { MetadataRoute } from "next";

const articles = [
  "technology-changing-our-lives",
  "importance-of-continuous-learning",
  "understanding-the-digital-economy",
  "ideas-shaping-tomorrow",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://koloseum.net";

  const staticPages = [
    "",
    "/lajmet",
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
      url: `${baseUrl}/lajmet/${slug}`,
      lastModified: new Date(),
    })),
  ];
}
