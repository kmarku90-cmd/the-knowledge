
import Link from "next/link";
import { notFound } from "next/navigation";
import { resolveSanityRedirect } from "../../sanity/redirect";

const articles: {
  slug: string;
  category: string;
  categorySlug: string;
  title: string;
  date: string;
  read: string;
  description: string;
  content: {heading: string; text: string}[];
}[] = [];

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return {
      title: "Artikulli nuk u gjet | Koloseum",
    };
  }

  return {
    title: `${article.title} | Koloseum`,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      siteName: "Koloseum",
      locale: "sq_AL",
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    await resolveSanityRedirect(`/lajmet/${slug}`);
    notFound();
  }
  const relatedArticles = articles
  .filter(
    (item) =>
      item.category === article.category &&
      item.slug !== article.slug
  )
  .slice(0, 3);

  return (
    <main className="min-h-screen bg-white text-neutral-950 dark:bg-[var(--background)] dark:text-[#ededed]">
      <article className="mx-auto max-w-3xl px-5 pb-20 pt-10 md:px-6 md:pb-24 md:pt-24">
        <Link
          href="/lajme"
          className="text-sm text-neutral-500 underline underline-offset-4 transition-colors hover:text-lime-700"
        >
          ← Kthehu te artikujt
        </Link>

        <header className="mt-12 border-b border-neutral-200 pb-8 md:mt-16 md:pb-10 dark:border-neutral-800">
          <p className="text-xs font-semibold tracking-[0.25em] text-lime-700 dark:text-lime-400">
            {article.category}
          </p>

          <h1 className="mt-6 text-3xl font-semibold leading-[1.2] tracking-tight text-neutral-950 dark:text-[#ededed] md:text-6xl">
            {article.title}
          </h1>

          <p className="mt-8 text-sm text-neutral-500 dark:text-neutral-400">
            {article.date} · {article.read}
          </p>

          <p className="mt-7 text-lg leading-8 text-neutral-600 dark:text-neutral-300 md:mt-8 md:text-xl md:leading-relaxed">
            {article.description}
          </p>
        </header>

        <div className="mt-12 space-y-12">
          {article.content.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#ededed]">
                {section.heading}
              </h2>

              <p className="mt-5 text-lg leading-8 text-neutral-600 dark:text-neutral-300">
                {section.text}
              </p>
            </section>
          ))}
        </div>

        
<div className="mt-16 border-t border-neutral-200 pt-8 dark:border-neutral-800">
  <Link
    href="/lajme"
    className="text-sm font-medium text-neutral-700 underline underline-offset-4 transition-colors hover:text-lime-700 dark:text-neutral-300 dark:hover:text-lime-400"
  >
    ← Zbuloni artikuj të tjerë
  </Link>
</div>

{relatedArticles.length > 0 && (
  <section className="mt-20 border-t border-neutral-200 pt-10 dark:border-neutral-800">
    <h2 className="text-xl font-bold tracking-tight text-neutral-950 dark:text-white">
      POSTIME TË NGJASHME
    </h2>

    <div className="mt-8 grid gap-8 md:grid-cols-3">
      {relatedArticles.map((related) => (
        <Link
          key={related.slug}
          href={`/lajme/${related.slug}`}
          className="group"
        >
          <p className="text-xs font-semibold tracking-wider text-lime-700 dark:text-lime-400">
            {related.category}
          </p>

          <h3 className="mt-3 text-lg font-semibold leading-snug text-neutral-950 transition-colors group-hover:text-lime-700 dark:text-white dark:group-hover:text-lime-400">
            {related.title}
          </h3>

          <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
            {related.date}
          </p>
        </Link>
      ))}
    </div>
  </section>
)}
      </article>
    </main>

  );
}
