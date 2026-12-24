import type {Metadata} from "next";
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

export default async function SanityCategoryPage({params}: Props) {
  const {category: slug} = await params;
  const [category, articles] = await Promise.all([
    getSanityCategory(slug),
    getSanityArticlesInCategory(slug),
  ]);

  if (!category) notFound();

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

      <section className="mx-auto max-w-[1400px] px-6 py-10 md:px-10 md:py-14">
        <div className="mb-8 flex items-end justify-between border-b border-black/10 pb-5 dark:border-white/20">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Artikujt e fundit
          </h2>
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
