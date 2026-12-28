import type {Metadata} from "next";
import Link from "next/link";
import {Suspense} from "react";
import FeaturedArticleCarousel, {
  type FeaturedArticleSlide,
} from "./components/FeaturedArticleCarousel";
import NewsSlider from "./components/NewsSlider";
import NewsSlides from "./components/NewsSlides";
import RandomArticleLinks from "./components/RandomArticleLinks";
import {
  getPublishedSanityArticles,
  getSanityArticlesInCategory,
  getSanityHomePage,
  type SanityArticle,
} from "./sanity/queries";

export const instant = false;

const ARTICLES_PER_SLIDER = 9;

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

function NewsRow({
  heading,
  cta,
  articles,
}: {
  heading: string;
  cta?: {href: string; label: string};
  articles: SanityArticle[];
}) {
  if (articles.length === 0) return null;

  return (
    <NewsSlider heading={heading} cta={cta}>
      <NewsSlides articles={articles.slice(0, ARTICLES_PER_SLIDER)} />
    </NewsSlider>
  );
}

export default async function Home() {
  const [homePage, currentAffairsArticles, politicsArticles, kosovoArticles, sportArticles, publishedArticles] = await Promise.all([
    getSanityHomePage(),
    getSanityArticlesInCategory("aktualitet"),
    getSanityArticlesInCategory("politike"),
    getSanityArticlesInCategory("kosove"),
    getSanityArticlesInCategory("sport"),
    getPublishedSanityArticles(),
  ]);
  const featuredArticle = homePage?.featuredArticle;
  const latestFlashArticles = publishedArticles.slice(0, 3);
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
    .slice(0, ARTICLES_PER_SLIDER);
  // Only the slides visible before scrolling count as displayed; excluding every
  // slide could leave too few recommendations.
  const alreadyDisplayedIds = [
    ...featuredArticleIds,
    ...articles.slice(0, 3).map((article) => article._id),
    ...currentAffairsArticles.slice(0, 3).map((article) => article._id),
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
          {latestFlashArticles.length > 0 ? (
            <div className="flash-news-ticker min-w-0 flex-1 overflow-hidden">
              <div className="flash-news-track text-sm text-black dark:text-white">
                {[false, true].map((isRepeat) => (
                  <div
                    key={isRepeat ? "repeat" : "primary"}
                    aria-hidden={isRepeat || undefined}
                    className={`flash-news-group ${
                      isRepeat ? "flash-news-repeat" : ""
                    }`}
                  >
                    {latestFlashArticles.map((article) => (
                      <div key={article._id} className="flex shrink-0 items-center gap-6">
                        <Link
                          href={`/${article.categorySlug}/${article.slug}`}
                          tabIndex={isRepeat ? -1 : undefined}
                          className="whitespace-nowrap transition-colors hover:text-neutral-600 dark:hover:text-neutral-300"
                        >
                          {article.title}
                        </Link>
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#a94852]/70"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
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

      <NewsRow
        heading="Lajmet e fundit"
        cta={{href: "/lajme", label: "TË GJITHA LAJMET"}}
        articles={articles}
      />
      <NewsRow
        heading="Lajmet e fundit nga Aktualiteti"
        articles={currentAffairsArticles}
      />
      <NewsRow
        heading="Lajmet e fundit nga Politika"
        articles={politicsArticles}
      />
      <NewsRow
        heading="Lajmet e fundit nga Kosova"
        articles={kosovoArticles}
      />
      <NewsRow
        heading="Lajmet e fundit nga Sporti"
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
            MËSONI MË SHUMË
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
