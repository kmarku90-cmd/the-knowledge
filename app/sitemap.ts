
import type { MetadataRoute } from "next";

const articles = [
  {
    category: "teknologji",
    slug: "technology-changing-our-lives",
  },
  {
    category: "edukim",
    slug: "importance-of-continuous-learning",
  },
  {
    category: "ekonomi",
    slug: "understanding-the-digital-economy",
  },
  {
    category: "shkence",
    slug: "ideas-shaping-tomorrow",
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://koloseum.net";

  const staticPages = [
    "",
    "/lajme",
    "/rreth-nesh",
    "/kontakt",
    "/privatesia",
  ];

  return [
    ...staticPages.map((page) => ({
      url: `${baseUrl}${page}`,
      lastModified: new Date(),
    })),

    ...articles.map((article) => ({
      url: `${baseUrl}/${article.category}/${article.slug}`,
      lastModified: new Date(),
    })),
  ];
}
