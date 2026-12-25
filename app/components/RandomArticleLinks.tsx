import {io} from "next/cache";
import Link from "next/link";
import type {SanityArticleLink} from "../sanity/queries";

type RandomArticleLinksProps = {
  articles: SanityArticleLink[];
  alreadyDisplayedIds: string[];
  count: number;
  gridColumnsClassName: string;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("sq-AL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

function shuffleArticles(articles: SanityArticleLink[]) {
  const shuffled = [...articles];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    const article = shuffled[index];
    shuffled[index] = shuffled[randomIndex];
    shuffled[randomIndex] = article;
  }

  return shuffled;
}

export default async function RandomArticleLinks({
  articles,
  alreadyDisplayedIds,
  count,
  gridColumnsClassName,
}: RandomArticleLinksProps) {
  await io();

  const alreadyDisplayed = new Set(alreadyDisplayedIds);
  const shuffled = shuffleArticles(articles);
  const notShownYet = shuffled.filter((article) => !alreadyDisplayed.has(article._id));
  const alreadyShown = shuffled.filter((article) => alreadyDisplayed.has(article._id));
  const recommendations = [...notShownYet, ...alreadyShown].slice(0, count);

  if (recommendations.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1400px] px-6 pb-16 pt-6 md:px-10">
      <div className="mb-7 pt-3">
        <h2 className="text-sm font-bold uppercase tracking-[0.16em]">
          Më shumë për të lexuar
        </h2>
      </div>

      <ol className={`grid gap-x-8 gap-y-7 ${gridColumnsClassName}`}>
        {recommendations.map((article, index) => (
          <li key={article._id} className="border-t border-black/10 pt-4 dark:border-white/20">
            <Link
              href={`/${article.categorySlug}/${article.slug}`}
              className="group grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-700"
            >
              <span
                aria-hidden="true"
                className="row-span-3 text-4xl font-light leading-none text-lime-700 dark:text-lime-400"
              >
                {index + 1}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-lime-700 dark:text-lime-400">
                {article.categoryLabel}
              </span>
              <h3 className="mt-1 text-base font-semibold leading-snug transition-colors group-hover:text-lime-700 dark:group-hover:text-lime-400">
                {article.title}
              </h3>
              <time
                dateTime={article.publishedAt}
                className="mt-2 text-xs text-neutral-500 dark:text-neutral-400"
              >
                {formatDate(article.publishedAt)}
              </time>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
