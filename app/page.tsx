import type {Metadata} from "next";
import Link from "next/link";
import {Suspense} from "react";
import FeaturedArticleCarousel, {
  type FeaturedArticleSlide,
} from "./components/FeaturedArticleCarousel";
import RandomArticleLinks from "./components/RandomArticleLinks";
import {
  getPublishedSanityArticles,
  getSanityArticlesInCategory,
  getSanityHomePage,
  type SanityArticle,
} from "./sanity/queries";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const homePage = await getSanityHomePage();

  return {
    title:
      homePage?.seo?.title ??
      "Koloseum – Portal Informativ për Shqipërinë dhe Botën",
    description:
      homePage?.seo?.description ??
      "Koloseum është portal informativ që sjell lajme, analiza dhe zhvillime nga Shqipëria, Kosova dhe bota, në politikë, ekonomi, sport e më shumë.",
    alternates: {canonical: "/"},
  };
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("sq-AL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

function CategoryNewsRow({
  title,
  heading,
  ctaCategory,
  categorySlug,
  articles,
}: {
  title: string;
  heading: string;
  ctaCategory: string;
  categorySlug: string;
  articles: SanityArticle[];
}) {
  const latestArticles = articles.slice(0, 3);

  if (latestArticles.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1400px] px-6 py-12 md:px-10">
      <div className="mb-8 flex items-end justify-between border-b border-black/10 pb-5 dark:border-white/20">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
            {title.toUpperCase()}
          </p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Lajmet e fundit nga {heading}
          </h2>
        </div>
        <Link
          href={`/${categorySlug}`}
          className="hidden text-sm font-bold transition-colors hover:text-lime-600 sm:block"
        >
          SHIKO LAJMET {ctaCategory} →
        </Link>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {latestArticles.map((article) => (
          <article key={article._id} className="group">
            <Link
              href={`/${article.categorySlug}/${article.slug}`}
              className="block overflow-hidden bg-gray-100"
            >
              <div
                className="aspect-[4/3] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{backgroundImage: `url('${article.imageUrl ?? ""}')`}}
              />
            </Link>
            <div className="pt-5">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                <span className="text-lime-700">{article.categoryLabel}</span>
                <span className="text-gray-300">/</span>
                <span className="text-gray-500">{formatDate(article.publishedAt)}</span>
              </div>
              <Link href={`/${article.categorySlug}/${article.slug}`}>
                <h3 className="text-xl font-bold leading-snug transition-colors group-hover:text-lime-700 md:text-2xl">
                  {article.title}
                </h3>
              </Link>
              <p className="mt-3 text-sm leading-6 text-gray-600">{article.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default async function Home() {
  const [homePage, politicsArticles, kosovoArticles, sportArticles, publishedArticles] = await Promise.all([
    getSanityHomePage(),
    getSanityArticlesInCategory("politike"),
    getSanityArticlesInCategory("kosove"),
    getSanityArticlesInCategory("sport"),
    getPublishedSanityArticles(),
  ]);
  const featuredArticle = homePage?.featuredArticle;
  const latestPublishedArticle = publishedArticles[0];
  const featuredArticles = featuredArticle
    ? [
        featuredArticle,
        ...publishedArticles
          .filter((article) => article._id !== featuredArticle._id)
          .slice(0, 9),
      ]
    : [];
  const featuredArticleIds = new Set(
    featuredArticles.map((article) => article._id),
  );
  const featuredSlides: FeaturedArticleSlide[] = featuredArticles.map(
    (article) => ({
      _id: article._id,
      title: article.title,
      slug: article.slug,
      categoryLabel: article.categoryLabel,
      categorySlug: article.categorySlug,
      description: article.description,
      publishedAt: article.publishedAt,
      readingTime: article.readingTime,
      imageUrl: article.imageUrl,
      formattedDate: formatDate(article.publishedAt),
      relatedArticles: publishedArticles
        .filter(
          (candidate) =>
            candidate._id !== article._id &&
            candidate.categorySlug === article.categorySlug,
        )
        .slice(0, 3)
        .map((candidate) => ({
          _id: candidate._id,
          title: candidate.title,
          slug: candidate.slug,
          categorySlug: candidate.categorySlug,
        })),
    }),
  );
  const articles = publishedArticles
    .filter((article) => !featuredArticleIds.has(article._id))
    .slice(0, 3);
  const alreadyDisplayedIds = [
    ...featuredArticleIds,
    ...articles.map((article) => article._id),
    ...politicsArticles.slice(0, 3).map((article) => article._id),
    ...kosovoArticles.slice(0, 3).map((article) => article._id),
    ...sportArticles.slice(0, 3).map((article) => article._id),
  ];
  const recommendationCandidates = publishedArticles.filter(
    (article) => !featuredArticleIds.has(article._id),
  );

  return (
    <main className="min-h-screen bg-white text-[var(--foreground)]">
      <section className="mx-auto max-w-[1400px] px-6 pt-3 md:px-10">
        <div className="flex items-center gap-3 overflow-hidden">
          <span className="flex w-fit shrink-0 items-center gap-2 bg-[#a94852] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
            <span className="flash-news-dot" aria-hidden="true" />
            <span>LAJMI I FUNDIT</span>
          </span>
          {latestPublishedArticle ? (
            <div className="flash-news-ticker min-w-0 flex-1 overflow-hidden">
              <Link
                href={`/${latestPublishedArticle.categorySlug}/${latestPublishedArticle.slug}`}
                className="flash-news-track block whitespace-nowrap text-sm text-black transition-colors hover:text-neutral-700 dark:text-white dark:hover:text-neutral-300"
              >
                <span>{latestPublishedArticle.title}</span>
                <span className="flash-news-repeat" aria-hidden="true">
                  {latestPublishedArticle.title}
                </span>
              </Link>
            </div>
          ) : (
            <p className="text-sm text-gray-600">
              Zhvillimet më të fundit nga Shqipëria dhe bota.
            </p>
          )}
        </div>
      </section>

      {featuredSlides.length > 0 && (
        <FeaturedArticleCarousel articles={featuredSlides} />
      )}

      <section className="mx-auto max-w-[1400px] px-6 py-12 md:px-10">
        <div className="mb-8 flex items-end justify-between border-b border-black/10 pb-5 dark:border-white/20">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
              QËNDRONI TË INFORMUAR
            </p>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Artikujt e fundit
            </h2>
          </div>

          <Link
            href="/lajme"
            className="hidden text-sm font-bold transition-colors hover:text-lime-600 sm:block"
          >
            TË GJITHË ARTIKUJT →
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {articles.map((article) => (
            <article key={article._id} className="group">
              <Link
                href={`/${article.categorySlug}/${article.slug}`}
                className="block overflow-hidden bg-gray-100"
              >
                <div
                  className="aspect-[4/3] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{backgroundImage: `url('${article.imageUrl ?? ""}')`}}
                />
              </Link>

              <div className="pt-5">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                  <span className="text-lime-700">{article.categoryLabel}</span>
                  <span className="text-gray-300">/</span>
                  <span className="text-gray-500">
                    {formatDate(article.publishedAt)}
                  </span>
                </div>

                <Link href={`/${article.categorySlug}/${article.slug}`}>
                  <h3 className="text-xl font-bold leading-snug transition-colors group-hover:text-lime-700 md:text-2xl">
                    {article.title}
                  </h3>
                </Link>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {article.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4 dark:border-white/20">
                  <span className="text-xs text-gray-500">
                    {article.readingTime}
                  </span>
                  <Link
                    href={`/${article.categorySlug}/${article.slug}`}
                    className="text-sm font-bold hover:text-lime-700"
                  >
                    Lexo më shumë →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <Link
          href="/lajme"
          className="mt-8 inline-block text-sm font-bold sm:hidden"
        >
          TË GJITHË ARTIKUJT →
        </Link>
      </section>

      <CategoryNewsRow
        title="Politikë"
        heading="Politika"
        ctaCategory="POLITIKË"
        categorySlug="politike"
        articles={politicsArticles}
      />
      <CategoryNewsRow
        title="Kosovë"
        heading="Kosova"
        ctaCategory="KOSOVA"
        categorySlug="kosove"
        articles={kosovoArticles}
      />
      <CategoryNewsRow
        title="Sport"
        heading="Sporti"
        ctaCategory="SPORT"
        categorySlug="sport"
        articles={sportArticles}
      />

      <section className="mx-auto max-w-[1400px] px-6 py-10 md:px-10">
        <div className="lime-section flex flex-col justify-between gap-8 bg-[#c8f169] p-8 md:flex-row md:items-center md:p-12">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-black">
              KOLOSEUM
            </p>
            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-black md:text-4xl">
              Njohuri që ju ndihmojnë të kuptoni botën.
            </h2>
          </div>

          <Link
            href="/rreth-nesh"
            className="w-fit border-b-2 border-black pb-2 text-sm font-bold transition-all hover:pr-2"
          >
            MËSONI MË SHUMË →
          </Link>
        </div>
      </section>

      <Suspense fallback={null}>
        <RandomArticleLinks
          articles={recommendationCandidates}
          alreadyDisplayedIds={alreadyDisplayedIds}
          count={9}
          gridColumnsClassName="sm:grid-cols-2 lg:grid-cols-3"
        />
      </Suspense>
    </main>
  );
}
