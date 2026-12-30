import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {Suspense} from "react";
import NewsFilter from "../components/NewsFilter";
import Pagination from "../components/Pagination";
import {getPublishedSanityArticles} from "../sanity/queries";
import {
  filterNews,
  getNewsHref,
  hasNewsFilter,
  parseNewsFilter,
  type NewsSearchParams,
} from "./news-filter";

export const instant = false;

const ARTICLES_PER_PAGE = 20;

type LajmePageProps = {
  searchParams: Promise<NewsSearchParams>;
};

/** Returns the page number, or null when the value is not a valid page. */
function parsePage(value: string | string[] | undefined) {
  if (value === undefined) return 1;
  return typeof value === "string" && /^[1-9]\d{0,5}$/.test(value)
    ? Number(value)
    : null;
}

export async function generateMetadata({
  searchParams,
}: LajmePageProps): Promise<Metadata> {
  const params = await searchParams;
  const page = parsePage(params.faqja) ?? 1;
  const filter = parseNewsFilter(params);
  const pageLabel = page > 1 ? ` – Faqja ${page}` : "";

  return {
    title: `Lajme të fundit nga Shqipëria dhe bota${pageLabel} | Koloseum`,
    description:
      "Koloseum sjell lajmet e fundit nga Shqipëria, Kosova dhe bota. Ndiqni politikën, ekonominë, aktualitetin, sportin dhe zhvillimet kryesore çdo ditë.",
    alternates: {canonical: getNewsHref(filter, page)},
    // Filtered lists repeat the main list, so keep them out of search results.
    ...(hasNewsFilter(filter) && {robots: {index: false, follow: true}}),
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

async function ArticleList({searchParams}: LajmePageProps) {
  const params = await searchParams;
  const page = parsePage(params.faqja);
  if (page === null) notFound();

  const filter = parseNewsFilter(params);
  const allArticles = (await getPublishedSanityArticles()).sort((first, second) => {
    const publishedAtOrder =
      new Date(second.publishedAt).getTime() - new Date(first.publishedAt).getTime();

    return publishedAtOrder ||
      new Date(second._updatedAt).getTime() - new Date(first._updatedAt).getTime();
  });

  const articles = filterNews(allArticles, filter);
  const years = Array.from(
    new Set([
      ...allArticles.map((article) => new Date(article.publishedAt).getUTCFullYear()),
      ...(filter.year ? [filter.year] : []),
    ]),
  )
    .filter(Number.isFinite)
    .sort((first, second) => second - first);

  const totalPages = Math.max(1, Math.ceil(articles.length / ARTICLES_PER_PAGE));
  if (page > totalPages) notFound();

  const firstIndex = (page - 1) * ARTICLES_PER_PAGE;
  const pageArticles = articles.slice(firstIndex, firstIndex + ARTICLES_PER_PAGE);

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
          Publikimet më të reja
        </p>
        <p className="text-sm text-neutral-500">{articles.length} artikuj</p>
      </div>

      <NewsFilter selected={filter} years={years} />

      {articles.length === 0 && (
        <p className="py-10 text-neutral-600">
          Nuk u gjet asnjë lajm. Provoni një datë ose fjalë tjetër.
        </p>
      )}

      <div className="divide-y divide-neutral-200">
        {pageArticles.map((article, index) => (
          <article
            key={article._id}
            className="grid gap-6 py-6 md:grid-cols-[80px_1fr_1fr] md:items-center"
          >
            <span className="hidden text-sm text-lime-700 dark:text-lime-400 md:block">
              {String(firstIndex + index + 1).padStart(2, "0")}
            </span>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs text-lime-700 dark:text-lime-400 md:hidden">
                  {String(firstIndex + index + 1).padStart(2, "0")}
                </span>
                <p className="text-xs font-semibold tracking-[0.2em] text-neutral-500">
                  {article.categoryLabel}
                </p>
                <span aria-hidden="true" className="text-xs text-neutral-500">·</span>
                <span className="text-xs text-neutral-500">
                  {formatDate(article.publishedAt)} · {article.readingTime}
                </span>
              </div>

              <Link
                href={`/${article.categorySlug}/${article.slug}`}
                className="mt-2 block text-2xl font-semibold leading-snug tracking-tight transition hover:text-neutral-500 md:text-3xl"
              >
                {article.title}
              </Link>
            </div>

            <div className="md:pl-12">
              <p className="leading-relaxed text-neutral-600">
                {article.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        getHref={(target) => getNewsHref(filter, target)}
      />
    </>
  );
}

export default function LajmePage({searchParams}: LajmePageProps) {
  return (
    <main className="min-h-screen bg-white text-neutral-950">
      <section className="mx-auto max-w-6xl px-6 pt-4 md:pt-5">
        <div className="border-b-2 border-black pb-3 dark:border-white">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-lime-700"
          >
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-black dark:hover:text-white">
                  Kreu
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Lajme</li>
            </ol>
          </nav>

          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Lajmet e fundit<span className="text-lime-600">.</span>
          </h1>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-6 pb-8 pt-3">
          <Suspense fallback={<div className="min-h-screen" />}>
            <ArticleList searchParams={searchParams} />
          </Suspense>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <Link
          href="/"
          className="text-sm font-medium underline underline-offset-4"
        >
          ← Kthehu në faqen kryesore
        </Link>
      </section>
    </main>
  );
}
