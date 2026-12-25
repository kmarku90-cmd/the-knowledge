export type LegacyArticle = {
  slug: string;
  category: string;
  categorySlug: string;
  title: string;
  date: string;
  publishedAt: string;
  read: string;
  description: string;
  cardImage?: string;
  sections: {heading: string; text: string}[];
};

export const testArticles: LegacyArticle[] = [];
