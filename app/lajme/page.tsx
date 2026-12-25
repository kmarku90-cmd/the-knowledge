import type {Metadata} from "next";
import Link from "next/link";
import {getPublishedSanityArticles} from "../sanity/queries";

export const instant = false;

export const metadata: Metadata = {
  title: "Lajme të fundit nga Shqipëria dhe bota | Koloseum",
  description:
    "Koloseum sjell lajmet e fundit nga Shqipëria, Kosova dhe bota. Ndiqni politikën, ekonominë, aktualitetin, sportin dhe zhvillimet kryesore çdo ditë.",
  alternates: {canonical: "/lajme"},
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("sq-AL", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

export default async function LajmePage() {
  const articles = (await getPublishedSanityArticles()).sort((first, second) => {
    const publishedAtOrder =
      new Date(second.publishedAt).getTime() - new Date(first.publishedAt).getTime();

    return publishedAtOrder ||
      new Date(second._updatedAt).getTime() - new Date(first._updatedAt).getTime();
  });

  return (
    <main className="min-h-screen bg-white text-neutral-950">
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-20 md:pt-28">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">
          KOLOSEUM
        </p>

        <h1 className="mt-6 text-6xl font-semibold tracking-tight md:text-8xl">
          Lajmet<span className="text-neutral-400">.</span>
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-neutral-600">
          Ide, analiza dhe këndvështrime mbi teknologjinë, ekonominë,
          jetën, shkencën dhe zhvillimet që na rrethojnë.
        </p>
      </section>

      <section className="border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-12 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
              Publikimet më të fundit
            </p>
            <p className="text-sm text-neutral-400">{articles.length} artikuj</p>
          </div>

          <div className="divide-y divide-neutral-200 border-y border-neutral-200">
            {articles.map((article, index) => (
              <article
                key={article._id}
                className="grid gap-6 py-10 md:grid-cols-[80px_1fr_1fr] md:items-center"
              >
                <span className="text-sm text-neutral-400">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-xs font-semibold tracking-[0.2em] text-neutral-500">
                      {article.categoryLabel}
                    </p>
                    <span className="text-xs text-neutral-400">
                      {formatDate(article.publishedAt)}
                    </span>
                  </div>

                  <Link
                    href={`/${article.categorySlug}/${article.slug}`}
                    className="mt-4 block text-2xl font-semibold leading-snug tracking-tight transition hover:text-neutral-500 md:text-3xl"
                  >
                    {article.title}
                  </Link>
                </div>

                <div className="md:pl-12">
                  <p className="leading-relaxed text-neutral-600">
                    {article.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs text-neutral-400">
                      {article.readingTime}
                    </span>

                    <Link
                      href={`/${article.categorySlug}/${article.slug}`}
                      className="text-sm font-medium underline underline-offset-4"
                    >
                      Lexo artikullin →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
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
