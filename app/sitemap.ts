
import type { MetadataRoute } from "next";
import {
  getPublishedSanityArticles,
  getPublishedSanityCategories,
} from "./sanity/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://koloseum.net";
  const [articles, categories] = await Promise.all([
    getPublishedSanityArticles(),
    getPublishedSanityCategories(),
  ]);

  const staticPages = [
    "",
    "/lajme",
    "/rreth-nesh",
    "/kontakt",
    "/privatesia",
  ];
  const existingCategories = [
    "aktualitet",
    "bote",
    "edukim",
    "ekonomi",
    "histori",
    "kosove",
    "kulture",
    "politike",
    "rajoni",
    "shendet",
    "shkence",
    "showbiz",
    "shqiperi",
    "sport",
    "teknologji",
    "turizem",
  ];
  const categoryPaths = new Set([
    ...existingCategories,
    ...categories.map((category) => category.slug),
  ]);
  const legacyEditorialPath =
    "/politike/rama-konfirmon-kater-kryebashkiaket-e-gjirokastres-per-9-majin";

  return [
    ...staticPages.map((page) => ({
      url: `${baseUrl}${page}`,
      lastModified: new Date(),
    })),
    ...Array.from(categoryPaths, (category) => ({
      url: `${baseUrl}/${category}`,
      lastModified: new Date(),
    })),
    {
      url: `${baseUrl}${legacyEditorialPath}`,
      lastModified: new Date(),
    },
    ...articles
      .filter((article) => !article.noIndex)
      .map((article) => ({
        url: `${baseUrl}/${article.categorySlug}/${article.slug}`,
        lastModified: new Date(article._updatedAt),
      })),
  ];
}
