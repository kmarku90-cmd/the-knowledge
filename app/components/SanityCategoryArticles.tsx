import Link from "next/link";
import { getSanityArticlesInCategory } from "../sanity/queries";

type SanityCategoryArticlesProps = {
  categorySlug: string;
  title: string;
};

export default async function SanityCategoryArticles({
  categorySlug,
  title,
}: SanityCategoryArticlesProps) {
  const articles = await getSanityArticlesInCategory(categorySlug);

  if (articles.length === 0) return null;

  return (
    <section className="mx-auto max-w-[1400px] px-6 py-10 md:px-10 md:py-14">
      <div className="mb-8 flex items-end justify-between border-b border-black/10 pb-5 dark:border-white/20">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
            {title.toUpperCase()}
          </p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Artikujt e publikuar
          </h2>
        </div>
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
                style={{ backgroundImage: `url('${article.imageUrl ?? ""}')` }}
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
  );
}
