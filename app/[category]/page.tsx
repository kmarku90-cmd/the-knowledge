import type {Metadata} from "next";
import {Suspense} from "react";
import Link from "next/link";
import {notFound} from "next/navigation";
import {
  getSanityArticlesInCategory,
  getSanityCategory,
} from "../sanity/queries";

type Props = {params: Promise<{category: string}>};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {category: slug} = await params;
  const category = await getSanityCategory(slug);

  if (!category) return {title: "Kategoria nuk u gjet | Koloseum"};

  return {
    title: `${category.seo?.title ?? category.title} | Koloseum`,
    description: category.seo?.description ?? category.description,
    alternates: {canonical: category.seo?.canonicalUrl ?? `/${slug}`},
    robots: category.seo?.noIndex ? {index: false, follow: true} : undefined,
  };
}

export default function SanityCategoryPage({params}: Props) {
  return (
    <Suspense fallback={<CategoryLoading />}>
      <SanityCategoryContent params={params} />
    </Suspense>
  );
}

function CategoryLoading() {
  return (
    <main className="min-h-[60vh] bg-[var(--background)] text-[var(--foreground)]">
      <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-10">
        <p className="text-sm text-neutral-500">Po ngarkohen artikujt…</p>
      </section>
    </main>
  );
}

async function SanityCategoryContent({params}: Props) {
  const {category: slug} = await params;
  const [category, articles] = await Promise.all([
    getSanityCategory(slug),
    getSanityArticlesInCategory(slug),
  ]);

  if (!category) notFound();

  const featuredArticle = articles[0];
  const remainingArticles = articles.slice(1);

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="mx-auto max-w-[1400px] px-6 pt-10 md:px-10 md:pt-14">
        <div className="border-b-2 border-black pb-6 dark:border-white">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-lime-700"
          >
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-black dark:hover:text-white">
                  KREU
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{category.navigationTitle ?? category.title}</li>
            </ol>
          </nav>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
              {category.navigationTitle ?? category.title}
              <span className="text-lime-600">.</span>
            </h1>
            {category.description && (
              <p className="max-w-md text-sm leading-6 text-gray-600 md:text-right">
                {category.description}
              </p>
            )}
          </div>
        </div>
      </section>

      {featuredArticle && (
        <section className="mx-auto max-w-[1400px] px-6 pt-10 md:px-10 md:pt-14">
          <Link
            href={`/${featuredArticle.categorySlug}/${featuredArticle.slug}`}
            className="group grid overflow-hidden rounded-sm border border-black/10 bg-white transition-colors hover:border-lime-600 dark:border-white/20 dark:bg-neutral-950 md:grid-cols-2"
            aria-label={`Artikulli i fundit: ${featuredArticle.title}`}
          >
            <div
              aria-hidden="true"
              className="aspect-[4/3] bg-neutral-100 bg-cover bg-center dark:bg-neutral-900 md:aspect-auto md:min-h-[420px]"
              style={
                featuredArticle.imageUrl
                  ? {backgroundImage: `url('${featuredArticle.imageUrl}')`}
                  : undefined
              }
            />
            <div className="flex flex-col justify-center p-7 md:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime-700">
                Lajmi i fundit · {featuredArticle.categoryLabel}
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight transition-colors group-hover:text-lime-700 md:text-5xl">
                {featuredArticle.title}
              </h2>
              <p className="mt-5 hidden text-base leading-7 text-gray-600 dark:text-neutral-300 md:block">
                {featuredArticle.description}
              </p>
              <span className="mt-8 text-sm font-bold">Lexo artikullin →</span>
            </div>
          </Link>
        </section>
      )}

      <section className="mx-auto max-w-[1400px] px-6 py-10 md:px-10 md:py-14">
        <div className="mb-8 flex items-end justify-between border-b border-black/10 pb-5 dark:border-white/20">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            {featuredArticle ? "Artikuj të tjerë" : "Artikujt e fundit"}
          </h2>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {remainingArticles.map((article) => (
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
                <p className="text-[10px] font-bold uppercase tracking-wider text-lime-700">
                  {article.categoryLabel}
                </p>
                <Link href={`/${article.categorySlug}/${article.slug}`}>
                  <h3 className="mt-3 text-xl font-bold leading-snug transition-colors group-hover:text-lime-700 md:text-2xl">
                    {article.title}
                  </h3>
                </Link>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {article.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
