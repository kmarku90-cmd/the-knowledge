import type {SanityArticle} from "../sanity/queries";
import {normalizeSearchText} from "../search-text";

export const MAX_QUERY_LENGTH = 120;

export type NewsFilterValues = {
  day?: number;
  month?: number;
  year?: number;
  query?: string;
};

type Param = string | string[] | undefined;

export type NewsSearchParams = {
  faqja?: Param;
  dita?: Param;
  muaji?: Param;
  viti?: Param;
  q?: Param;
};

/** Values outside the range are ignored, as if nothing was selected. */
function parseNumber(value: Param, min: number, max: number) {
  if (typeof value !== "string" || !/^\d{1,4}$/.test(value)) return undefined;
  const number = Number(value);
  return number >= min && number <= max ? number : undefined;
}

export function cleanQuery(value: string) {
  return value.slice(0, MAX_QUERY_LENGTH).trim() || undefined;
}

export function parseNewsFilter(params: NewsSearchParams): NewsFilterValues {
  return {
    day: parseNumber(params.dita, 1, 31),
    month: parseNumber(params.muaji, 1, 12),
    year: parseNumber(params.viti, 1900, 2999),
    query: typeof params.q === "string" ? cleanQuery(params.q) : undefined,
  };
}

export function hasNewsFilter({day, month, year, query}: NewsFilterValues) {
  return Boolean(day || month || year || query);
}

/** Compares in UTC, the time zone used for the dates shown on the site. */
function matchesDate(publishedAt: string, {day, month, year}: NewsFilterValues) {
  const date = new Date(publishedAt);
  return (
    (!day || date.getUTCDate() === day) &&
    (!month || date.getUTCMonth() + 1 === month) &&
    (!year || date.getUTCFullYear() === year)
  );
}

function getBodyText(body: SanityArticle["body"] | null) {
  return (body ?? [])
    .map((block) =>
      Array.isArray(block.children)
        ? block.children
            .map((child) => (typeof child.text === "string" ? child.text : ""))
            .join("")
        : "",
    )
    .join(" ");
}

/** Keeps articles from the chosen date that contain every searched word. */
export function filterNews<
  T extends Pick<SanityArticle, "title" | "description" | "body" | "publishedAt">,
>(articles: T[], filter: NewsFilterValues) {
  const words = normalizeSearchText(filter.query ?? "").split(/\s+/).filter(Boolean);

  return articles.filter((article) => {
    if (!matchesDate(article.publishedAt, filter)) return false;
    if (words.length === 0) return true;

    const text = normalizeSearchText(
      `${article.title} ${article.description ?? ""} ${getBodyText(article.body)}`,
    );
    return words.every((word) => text.includes(word));
  });
}

export function getNewsHref({day, month, year, query}: NewsFilterValues, page = 1) {
  const params = new URLSearchParams();
  if (day) params.set("dita", String(day));
  if (month) params.set("muaji", String(month));
  if (year) params.set("viti", String(year));
  if (query) params.set("q", query);
  if (page > 1) params.set("faqja", String(page));

  const search = params.toString();
  return search ? `/lajme?${search}` : "/lajme";
}
