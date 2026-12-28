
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
    "/redaksia",
    "/politika-editoriale",
    "/kontakt",
    "/privatesia",
    "/termat-dhe-kushtet",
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
  const newestArticleByCategory = new Map<
    string,
    (typeof articles)[number]
  >();

  for (const article of articles) {
    if (!newestArticleByCategory.has(article.categorySlug)) {
      newestArticleByCategory.set(article.categorySlug, article);
    }
  }

  const latestNewsArticle = articles[0];
  const legacyArticleSlug =
    "rama-konfirmon-kater-kryebashkiaket-e-gjirokastres-per-9-majin";
  const hasLegacyArticle = articles.some(
    (article) =>
      article.categorySlug === "politike" && article.slug === legacyArticleSlug,
  );

  return [
    ...staticPages.map((page) => ({
      url: `${baseUrl}${page}`,
    })),
    ...Array.from(categoryPaths, (category) => {
      const newestArticle =
        category === "lajme" ? latestNewsArticle : newestArticleByCategory.get(category);

      return {
        url: `${baseUrl}/${category}`,
        ...(newestArticle && {
          lastModified: newestArticle._updatedAt || newestArticle.publishedAt,
        }),
      };
    }),
    ...(!hasLegacyArticle
      ? [
          {
            url: `${baseUrl}/politike/${legacyArticleSlug}`,
            lastModified: "2026-12-23",
          },
        ]
      : []),
    ...articles.map((article) => ({
        url: `${baseUrl}/${article.categorySlug}/${article.slug}`,
        lastModified: article._updatedAt || article.publishedAt,
      })),
  ];
}
