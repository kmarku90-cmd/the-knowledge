import Link from "next/link";
import type {CSSProperties} from "react";
import {sanityImageProps} from "../sanity/image";
import type {SanityArticle} from "../sanity/queries";

const COLUMNS = 3;
const ROWS = 2;
const ARTICLES_PER_PAGE = COLUMNS * ROWS;

function formatDate(value: string) {
  return new Intl.DateTimeFormat("sq-AL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

/**
 * Places a slide in a two-row NewsSlider so each desktop page of six reads left
 * to right, then down. Only the first slide of a page is a desktop snap point.
 */
function getTwoRowPlacement(index: number) {
  const page = Math.floor(index / ARTICLES_PER_PAGE);
  const position = index % ARTICLES_PER_PAGE;

  return {
    className: `md:w-auto md:[grid-column:var(--slide-column)] md:[grid-row:var(--slide-row)] ${
      position === 0 ? "" : "md:snap-align-none"
    }`,
    style: {
      "--slide-column": page * COLUMNS + (position % COLUMNS) + 1,
      "--slide-row": Math.floor(position / COLUMNS) + 1,
    } as CSSProperties,
  };
}

function NewsSlide({
  article,
  placement,
}: {
  article: SanityArticle;
  placement?: {className: string; style: CSSProperties};
}) {
  const href = `/${article.categorySlug}/${article.slug}`;

  return (
    <li
      className={`group w-[82%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] ${
        placement?.className ?? "md:w-[calc((100%-4rem)/3)]"
      }`}
      style={placement?.style}
    >
      <article>
        <Link href={href} className="block aspect-[4/3] overflow-hidden bg-gray-100">
          {article.imageUrl && (
            <img
              {...sanityImageProps(article.imageUrl)}
              sizes="(min-width: 1400px) 420px, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 82vw"
              alt={article.imageAlt ?? article.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
        </Link>
        <div className="pt-4">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
            <span className="text-lime-700">{article.categoryLabel}</span>
            <span className="text-gray-300">·</span>
            <time
              className="normal-case font-normal tracking-normal text-gray-500"
              dateTime={article.publishedAt}
            >
              {formatDate(article.publishedAt)}
            </time>
            <span className="text-gray-300">·</span>
            <span className="normal-case font-normal tracking-normal text-gray-500">
              {article.readingTime}
            </span>
          </div>
          <Link href={href}>
            <h3 className="text-base font-bold leading-snug transition-colors group-hover:text-lime-700 md:text-lg">
              {article.title}
            </h3>
          </Link>
        </div>
      </article>
    </li>
  );
}

export default function NewsSlides({
  articles,
  twoRows = false,
}: {
  articles: SanityArticle[];
  /** Must match the twoRows prop of the surrounding NewsSlider. */
  twoRows?: boolean;
}) {
  const lastPageCount = articles.length % ARTICLES_PER_PAGE;
  const needsFiller =
    articles.length > ARTICLES_PER_PAGE &&
    lastPageCount > 0 &&
    lastPageCount < COLUMNS;

  return (
    <>
      {articles.map((article, index) => (
        <NewsSlide
          key={article._id}
          article={article}
          placement={twoRows ? getTwoRowPlacement(index) : undefined}
        />
      ))}
      {/* Keeps the last desktop page full width, so it never repeats slides. */}
      {twoRows && needsFiller && (
        <li
          aria-hidden="true"
          className="hidden md:block"
          style={{
            gridColumn: Math.ceil(articles.length / ARTICLES_PER_PAGE) * COLUMNS,
            gridRow: 1,
          }}
        />
      )}
    </>
  );
}
