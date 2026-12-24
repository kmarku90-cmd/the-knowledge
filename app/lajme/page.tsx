import Link from "next/link";

export const metadata = {
  title: "Lajme të fundit nga Shqipëria dhe bota | Koloseum",
  description: "Koloseum sjell lajmet e fundit nga Shqipëria, Kosova dhe bota. Ndiqni politikën, ekonominë, aktualitetin, sportin dhe zhvillimet kryesore çdo ditë.",
  alternates: {
    canonical: "/lajme",
  },
};

const articles = [
  {
    slug: "technology-changing-our-lives",
     category: "TEKNOLOGJI",
  categorySlug: "teknologji",
    date: "Dhjetor 2026",
    title: "Si po ndryshon teknologjia mënyrën tonë të jetesës",
    description:
      "Zbuloni risitë dhe zhvillimet teknologjike që po formësojnë botën tonë të përditshme.",
    read: "5 min lexim",
  },
  {
    slug: "importance-of-continuous-learning",
    category: "JETË DHE STIL",
    categorySlug: "edukim",
    date: "Dhjetor 2026",
    title: "Rëndësia e të mësuarit gjatë gjithë jetës",
    description:
      "Pse kureshtja, njohuritë dhe të mësuarit e vazhdueshëm mbeten thelbësore në një botë që ndryshon.",
    read: "4 min lexim",
  },
  {
    slug: "understanding-the-digital-economy",
    category: "EKONOMI",
    categorySlug: "ekonomi",
    date: "Dhjetor 2026",
    title: "Të kuptojmë ekonominë dixhitale",
    description:
      "Njihuni me mundësitë, sfidat dhe idetë që po transformojnë biznesin modern.",
    read: "6 min lexim",
  },
  {
    slug: "ideas-shaping-tomorrow",
    category: "SHKENCË",
    categorySlug: "shkence",
    date: "Dhjetor 2026",
    title: "Idetë që po formësojnë të ardhmen",
    description:
      "Një vështrim mbi zbulimet shkencore dhe idetë e reja që mund të ndikojnë në të ardhmen tonë.",
    read: "7 min lexim",
  },
];

export default function LajmetPage() {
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
            <p className="text-sm text-neutral-400">
              {articles.length} artikuj
            </p>
          </div>

          <div className="divide-y divide-neutral-200 border-y border-neutral-200">
            {articles.map((article, index) => (
              <article
                key={article.slug}
                className="grid gap-6 py-10 md:grid-cols-[80px_1fr_1fr] md:items-center"
              >
                <span className="text-sm text-neutral-400">
                  {String(index + 1).padStart(2, "0")}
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
                      {article.read}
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
