import Link from "next/link";
import { Suspense } from "react";
import Breadcrumbs from "../components/Breadcrumbs";
import {
  getPublishedSanityArticles,
  getPublishedSanityCategories,
} from "../sanity/queries";

export const metadata = {
  title: "Sitemap – Harta e faqes | Koloseum",
  description:
    "Harta e plotë e faqes Koloseum me lidhje drejt faqeve kryesore, kategorive dhe artikujve të fundit.",
  alternates: { canonical: "/sitemap" },
};

const staticPages = [
  { label: "Kreu", href: "/" },
  { label: "Të gjitha lajmet", href: "/lajme" },
  { label: "Rreth nesh", href: "/rreth-nesh" },
  { label: "Redaksia", href: "/redaksia" },
  { label: "Politika editoriale", href: "/politika-editoriale" },
  { label: "Kontakt", href: "/kontakt" },
  { label: "Politika e privatësisë", href: "/privatesia" },
  { label: "Termat dhe kushtet", href: "/termat-dhe-kushtet" },
];

const defaultCategories = [
  { slug: "shqiperi", title: "Shqipëri" },
  { slug: "politike", title: "Politikë" },
  { slug: "ekonomi", title: "Ekonomi" },
  { slug: "kosove", title: "Kosovë" },
  { slug: "bote", title: "Botë" },
  { slug: "aktualitet", title: "Aktualitet" },
  { slug: "rajoni", title: "Rajoni" },
  { slug: "sport", title: "Sport" },
  { slug: "teknologji", title: "Teknologji" },
  { slug: "shkence", title: "Shkencë" },
  { slug: "shendet", title: "Shëndet" },
  { slug: "kulture", title: "Kulturë" },
  { slug: "histori", title: "Histori" },
  { slug: "showbiz", title: "Showbiz" },
  { slug: "turizem", title: "Turizëm" },
  { slug: "edukim", title: "Edukim" },
];

const MAX_ARTICLES_PER_CATEGORY_PER_YEAR = 25;

function getArticleYear(dateValue?: string): string {
  if (!dateValue) return "Të tjera";
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return "Të tjera";
  return String(parsed.getUTCFullYear());
}

async function DynamicSitemapSections() {
  const [articles, sanityCategories] = await Promise.all([
    getPublishedSanityArticles(),
    getPublishedSanityCategories(),
  ]);

  const categoryMap = new Map<string, string>(
    defaultCategories.map((category) => [category.slug, category.title]),
  );

  for (const category of sanityCategories) {
    if (!categoryMap.has(category.slug)) {
      categoryMap.set(category.slug, category.title);
    }
  }

  const categories = Array.from(categoryMap.entries()).map(([slug, title]) => ({
    slug,
    title,
  }));

  const articlesByYear = new Map<string, typeof articles>();
  for (const article of articles) {
    const year = getArticleYear(article.publishedAt || article._updatedAt);
    const existing = articlesByYear.get(year);
    if (existing) {
      existing.push(article);
    } else {
      articlesByYear.set(year, [article]);
    }
  }

  const sortedYears = Array.from(articlesByYear.keys()).sort((a, b) => {
    if (a === "Të tjera") return 1;
    if (b === "Të tjera") return -1;
    return Number(b) - Number(a);
  });

  const yearSections = sortedYears.map((year) => {
    const yearArticles = articlesByYear.get(year) ?? [];
    const byCategory = new Map<string, typeof articles>();
    for (const article of yearArticles) {
      const existing = byCategory.get(article.categorySlug);
      if (existing) {
        existing.push(article);
      } else {
        byCategory.set(article.categorySlug, [article]);
      }
    }

    const groups = [
      ...categories
        .map((category) => ({
          slug: category.slug,
          title: category.title,
          items: byCategory.get(category.slug) ?? [],
        }))
        .filter((group) => group.items.length > 0),
      ...Array.from(byCategory.entries())
        .filter(([slug]) => !categoryMap.has(slug))
        .map(([slug, items]) => ({
          slug,
          title: slug,
          items,
        })),
    ];

    return {
      year,
      totalCount: yearArticles.length,
      groups,
    };
  });

  return (
    <>
      <section className="mt-10 border-t border-neutral-200 pt-8 dark:border-neutral-800">
        <h2 className="text-xl font-bold tracking-tight">Kategoritë</h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/${category.slug}`}
                className="text-sm text-neutral-700 transition-colors hover:text-lime-700 dark:text-neutral-300 dark:hover:text-lime-400"
              >
                {category.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {yearSections.length > 0 && (
        <section className="mt-10 border-t border-neutral-200 pt-8 dark:border-neutral-800">
          <h2 className="text-xl font-bold tracking-tight">
            Artikujt sipas viteve ({articles.length})
          </h2>
          <div className="mt-6 space-y-4">
            {yearSections.map((section, index) => (
              <details
                key={section.year}
                open={index === 0}
                className="group rounded-lg border border-neutral-200 p-5 dark:border-neutral-800"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-bold tracking-tight">
                  <span>
                    {section.year}{" "}
                    <span className="text-sm font-normal text-neutral-500">
                      ({section.totalCount} artikuj)
                    </span>
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-lime-700 dark:text-lime-400">
                    <span className="group-open:hidden">Shfaq</span>
                    <span className="hidden group-open:inline">Fshih</span>
                  </span>
                </summary>

                <div className="mt-6 grid gap-8 md:grid-cols-2">
                  {section.groups.map((group) => {
                    const visibleItems = group.items.slice(
                      0,
                      MAX_ARTICLES_PER_CATEGORY_PER_YEAR,
                    );
                    const hasMore =
                      group.items.length > MAX_ARTICLES_PER_CATEGORY_PER_YEAR;

                    return (
                      <div key={group.slug}>
                        <h3 className="border-b border-neutral-200 pb-2 text-sm font-bold uppercase tracking-wider text-neutral-900 dark:border-neutral-800 dark:text-neutral-100">
                          <Link
                            href={`/${group.slug}`}
                            className="transition-colors hover:text-lime-700 dark:hover:text-lime-400"
                          >
                            {group.title} ({group.items.length})
                          </Link>
                        </h3>
                        <ul className="mt-3 space-y-2">
                          {visibleItems.map((article) => (
                            <li key={article._id}>
                              <Link
                                href={`/${article.categorySlug}/${article.slug}`}
                                className="text-sm leading-6 text-neutral-700 transition-colors hover:text-lime-700 dark:text-neutral-300 dark:hover:text-lime-400"
                              >
                                {article.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        {hasMore && (
                          <p className="mt-3">
                            <Link
                              href={`/${group.slug}`}
                              className="text-xs font-semibold text-lime-700 hover:underline dark:text-lime-400"
                            >
                              Shiko të gjitha në {group.title} →
                            </Link>
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </details>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default function SitemapPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] px-6 pt-4 pb-12 text-[var(--foreground)] md:pt-5">
      <div className="mx-auto max-w-5xl">
        <Breadcrumbs current="Sitemap" />

        <header className="mt-8 border-b-2 border-black pb-6 dark:border-white">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Sitemap<span className="text-lime-600">.</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-600 dark:text-neutral-400">
            Harta e faqes me akses të shpejtë te seksionet kryesore, kategoritë
            dhe artikujt e publikuar në Koloseum.
          </p>
        </header>

        <section className="mt-8">
          <h2 className="text-xl font-bold tracking-tight">Faqet kryesore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {staticPages.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  className="text-sm text-neutral-700 transition-colors hover:text-lime-700 dark:text-neutral-300 dark:hover:text-lime-400"
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <Suspense
          fallback={
            <p className="mt-10 text-sm text-neutral-500">
              Po ngarkohen kategoritë dhe artikujt…
            </p>
          }
        >
          <DynamicSitemapSections />
        </Suspense>
      </div>
    </main>
  );
}
