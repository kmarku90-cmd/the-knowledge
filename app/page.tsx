import Link from "next/link";
import { Space_Grotesk } from "next/font/google";

const font = Space_Grotesk({ subsets: ["latin"] });

const articles = [
  {
    slug: "technology-changing-our-lives",
    category: "Technology",
    title: "How Technology Is Changing the Way We Live",
    description:
      "Discover the innovations and digital developments shaping our everyday world.",
  },
  {
    slug: "importance-of-continuous-learning",
    category: "Lifestyle",
    title: "The Importance of Continuous Learning",
    description:
      "Why curiosity, knowledge and lifelong learning remain essential in a changing world.",
  },
  {
    slug: "understanding-the-digital-economy",
    category: "Business",
    title: "Understanding the Digital Economy",
    description:
      "Explore the opportunities, challenges and ideas transforming modern business.",
  },
];

export default function Home() {
  return (
    <main className={`${font.className} min-h-screen bg-[#0e1015] text-[#f4f5f7]`}>
      <div className="mx-auto max-w-6xl px-6 pb-20">
        <section className="py-24 md:py-32">
          <p className="text-sm text-[#c6f432]">
            Ideas · Insights · Perspectives
          </p>

          <h1 className="mt-7 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-8xl">
            Knowledge shapes the way we see.
          </h1>

          <p className="mt-8 max-w-xl text-xl leading-relaxed text-[#b4b9c6]">
            An independent space for discovering ideas, understanding the world
            and exploring the subjects that shape our future.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-7">
            <Link
              href="/blog"
              className="rounded-full bg-[#c6f432] px-7 py-4 font-bold text-[#0e1015] transition hover:bg-white"
            >
              Explore Articles →
            </Link>
            <Link href="/about" className="underline-offset-4 hover:underline">
              Discover our story
            </Link>
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold md:text-4xl">Latest Articles</h2>
            <Link href="/blog" className="underline-offset-4 hover:underline">
              View all articles →
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="flex flex-col gap-4 rounded-2xl bg-[#1b1e27] p-8 transition hover:bg-[#242835]"
              >
                <p className="text-sm text-[#c6f432]">
                  {article.category} · December 2026
                </p>
                <h3 className="text-2xl font-bold leading-snug">
                  {article.title}
                </h3>
                <p className="leading-relaxed text-[#b4b9c6]">
                  {article.description}
                </p>
                <span className="mt-auto text-[#c6f432]">Read article →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-20 rounded-2xl bg-[#c6f432] p-8 text-[#0e1015] md:p-12">
          <h2 className="max-w-2xl text-3xl font-bold leading-tight md:text-5xl">
            Stay curious. Keep discovering. Never stop learning.
          </h2>
          <Link
            href="/blog"
            className="mt-7 inline-block font-bold underline underline-offset-4"
          >
            Discover More →
          </Link>
        </section>
      </div>
    </main>
  );
}