
import Link from "next/link";

const articles = [
  {
    category: "TECHNOLOGY",
    date: "December 2026",
    title: "How Technology Is Reshaping Our Everyday Lives",
    description:
      "Exploring the innovations, ideas and digital developments transforming the modern world.",
    number: "01",
  },
  {
    category: "LIFESTYLE",
    date: "December 2026",
    title: "The Importance of Never Stopping Learning",
    description:
      "Why curiosity, knowledge and continuous learning matter more than ever.",
    number: "02",
  },
  {
    category: "BUSINESS",
    date: "December 2026",
    title: "Understanding the New Digital Economy",
    description:
      "A closer look at the opportunities and changes shaping modern business.",
    number: "03",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-neutral-950">
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-24 md:pb-32 md:pt-32">
        <div className="max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">
            Ideas · Insights · Perspectives
          </p>

          <h1 className="mt-8 text-6xl font-semibold leading-[1.05] tracking-tight md:text-8xl">
            Knowledge
            <br />
            shapes the
            <br />
            <span className="text-neutral-400">way we see.</span>
          </h1>

          <p className="mt-10 max-w-xl text-lg leading-relaxed text-neutral-600">
            An independent space for discovering ideas,
            understanding the world and exploring the subjects
            that shape our future.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="/blog"
              className="bg-neutral-950 px-7 py-4 text-sm font-medium text-white transition hover:bg-neutral-700"
            >
              Explore Articles →
            </Link>

            <Link
              href="/about"
              className="text-sm font-medium underline underline-offset-4"
            >
              Discover our story
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
                The Journal
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
                Latest Articles
              </h2>
            </div>

            <Link
              href="/blog"
              className="text-sm font-medium underline underline-offset-4"
            >
              View all articles →
            </Link>
          </div>

          <div className="mt-14 divide-y divide-neutral-200 border-y border-neutral-200">
            {articles.map((article) => (
              <article
                key={article.number}
                className="grid gap-6 py-10 md:grid-cols-[80px_1fr_1fr] md:items-center"
              >
                <span className="text-sm text-neutral-400">
                  {article.number}
                </span>

                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-neutral-500">
                    {article.category}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold leading-snug tracking-tight">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-xs text-neutral-400">
                    {article.date}
                  </p>
                </div>

                <div className="md:pl-12">
                  <p className="max-w-md leading-relaxed text-neutral-600">
                    {article.description}
                  </p>
                  <Link
                    href="/blog"
                    className="mt-5 inline-block text-sm font-medium underline underline-offset-4"
                  >
                    Read article →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-950 px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
            A world of ideas
          </p>

          <h2 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            Stay curious. Keep discovering. Never stop learning.
          </h2>

          <Link
            href="/blog"
            className="mt-10 inline-block border border-white px-7 py-4 text-sm transition hover:bg-white hover:text-neutral-950"
          >
            Discover More →
          </Link>
        </div>
      </section>
    </main>
  );
}
