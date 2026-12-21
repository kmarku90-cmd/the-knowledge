
import Link from "next/link";

const articles = [
  {
    slug: "technology-changing-our-lives",
    category: "TECHNOLOGY",
    date: "December 2026",
    title: "How Technology Is Changing the Way We Live",
    description:
      "Discover the innovations and digital developments shaping our everyday world.",
    read: "5 min read",
  },
  {
    slug: "importance-of-continuous-learning",
    category: "LIFESTYLE",
    date: "December 2026",
    title: "The Importance of Continuous Learning",
    description:
      "Why curiosity, knowledge and lifelong learning remain essential in a changing world.",
    read: "4 min read",
  },
  {
    slug: "understanding-the-digital-economy",
    category: "BUSINESS",
    date: "December 2026",
    title: "Understanding the Digital Economy",
    description:
      "Explore the opportunities, challenges and ideas transforming modern business.",
    read: "6 min read",
  },
  {
    slug: "ideas-shaping-tomorrow",
    category: "SCIENCE",
    date: "December 2026",
    title: "The Ideas Shaping Tomorrow",
    description:
      "A look at scientific discoveries and emerging ideas that could shape our future.",
    read: "7 min read",
  },
];

export default function Blog() {
  return (
    <main className="min-h-screen bg-white text-neutral-950">
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-20 md:pt-28">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">
          The Journal
        </p>

        <h1 className="mt-6 text-6xl font-semibold tracking-tight md:text-8xl">
          Articles<span className="text-neutral-400">.</span>
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-neutral-600">
          Ideas, insights and perspectives on technology,
          business, lifestyle, science and the world around us.
        </p>
      </section>

      <section className="border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-12 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
              Explore our latest stories
            </p>
            <p className="text-sm text-neutral-400">
              {articles.length} Articles
            </p>
          </div>

          <div className="divide-y divide-neutral-200 border-y border-neutral-200">
            {articles.map((article, index) => (
              <article
                key={article.slug}
                className="grid gap-6 py-10 md:grid-cols-[80px_1fr_1fr] md:items-center"
              >
                <span className="text-sm text-neutral-400">
                  0{index + 1}
                </span>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-xs font-semibold tracking-[0.2em] text-neutral-500">
                      {article.category}
                    </p>
                    <span className="text-xs text-neutral-400">
                      {article.date}
                    </span>
                  </div>

                  <Link
                    href={`/blog/${article.slug}`}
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
                      {article.read}
                    </span>
                    <Link
                      href={`/blog/${article.slug}`}
                      className="text-sm font-medium underline underline-offset-4"
                    >
                      Read article →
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
          ← Back to Home
        </Link>
      </section>
    </main>
  );
}
