
import Link from "next/link";

export const metadata = {
  title: "Koloseum – Portal Informativ për Shqipërinë dhe Botën",
  description: "Koloseum është portal informativ që sjell lajme, analiza dhe zhvillime nga Shqipëria, Kosova dhe bota, në politikë, ekonomi, sport e më shumë.",
  alternates: {
    canonical: "/",
  },
};

const articles = [
  {
    category: "JETË DHE STIL",
categorySlug: "edukim",
    date: "21 Dhjetor 2026",
    title: "Rëndësia e të mësuarit gjatë gjithë jetës",
    description:
      "Pse zhvillimi i vazhdueshëm i njohurive dhe aftësive është thelbësor në një botë që ndryshon vazhdimisht.",
    read: "5 min lexim",
    slug: "importance-of-continuous-learning",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85",
  },
  {
   category: "EKONOMI",
categorySlug: "ekonomi",
    date: "21 Dhjetor 2026",
    title: "Ekonomia dixhitale dhe e ardhmja e biznesit",
    description:
      "Si teknologjia, inovacioni dhe platformat dixhitale po transformojnë mënyrën se si funksionojnë bizneset.",
    read: "6 min lexim",
    slug: "understanding-the-digital-economy",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
  },
  {
    category: "SHKENCË",
categorySlug: "shkence",
    date: "21 Dhjetor 2026",
    title: "Idetë që po formësojnë të ardhmen",
    description:
      "Zbuloni zhvillimet shkencore dhe idetë inovative që mund të ndryshojnë shoqërinë tonë.",
    read: "4 min lexim",
    slug: "ideas-shaping-tomorrow",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=85",
  },
];


const navigation = [
  { label: "Kryefaqja", href: "/" },
  { label: "Shqipëri", href: "/lajme" },
  { label: "Politikë", href: "/lajme" },
  { label: "Ekonomi", href: "/lajme" },
  { label: "Teknologji", href: "/lajme" },
  { label: "Shkencë", href: "/lajme" },
  { label: "Botë", href: "/lajme" },
  { label: "Kulturë", href: "/lajme" },
];


export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[var(--foreground)]">
      


      {/* LATEST NEWS STRIP */}
      <section className="mx-auto max-w-[1400px] px-6 pt-7 md:px-10">
        <div className="flex flex-wrap items-center gap-3 border-b border-black/10 pb-5 dark:border-white/20">
          <span className="lime-section bg-[#c8f169] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider">
  LAJMET E FUNDIT
</span>
          <p className="text-sm text-gray-600">
            Zhvillimet më të fundit nga Shqipëria dhe bota.
          </p>
        </div>
      </section>

      {/* FEATURED STORY */}
      <section className="mx-auto grid max-w-[1400px] gap-10 px-6 py-10 md:grid-cols-2 md:px-10 md:py-14">
        <div className="flex flex-col justify-center">
          <div className="mb-5 flex items-center gap-3">
           <span className="lime-section bg-[#c8f169] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider">
  TEKNOLOGJI
</span>
            <span className="text-xs text-gray-500">
              21 Dhjetor 2026 · 5 min lexim
            </span>
          </div>

          <h1 className="max-w-xl text-4xl font-bold leading-[1.12] tracking-tight md:text-5xl lg:text-6xl">
            Si po ndryshon teknologjia mënyrën tonë të jetesës
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-gray-600 md:text-lg">
            Nga inteligjenca artificiale te inovacionet dixhitale, zbuloni
            zhvillimet që po transformojnë jetën tonë të përditshme dhe të
            ardhmen e shoqërisë.
          </p>

          <Link
            href="/teknologji/technology-changing-our-lives"
            className="mt-8 inline-flex w-fit items-center gap-3 border-b-2 border-[#c8f169] pb-2 text-sm font-bold transition-all hover:gap-5"
          >
            LEXO ARTIKULLIN <span>→</span>
          </Link>
        </div>

        <Link
          href="/teknologji/technology-changing-our-lives"
          className="group relative min-h-[320px] overflow-hidden bg-gray-100 md:min-h-[440px]"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=90')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </Link>
      </section>

      {/* LATEST ARTICLES */}
      <section className="mx-auto max-w-[1400px] px-6 py-12 md:px-10">
        <div className="mb-8 flex items-end justify-between border-b border-black/10 pb-5 dark:border-white/20">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
              QËNDRONI TË INFORMUAR
            </p>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Artikujt e fundit
            </h2>
          </div>

          <Link
            href="/lajme"
            className="hidden text-sm font-bold transition-colors hover:text-lime-600 sm:block"
          >
            TË GJITHË ARTIKUJT →
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {articles.map((article) => (
            <article key={article.slug} className="group">
              <Link
                href={`/${article.categorySlug}/${article.slug}`}
                className="block overflow-hidden bg-gray-100"
              >
                <div
                  className="aspect-[4/3] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${article.image}')`,
                  }}
                />
              </Link>

              <div className="pt-5">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                  <span className="text-lime-700">{article.category}</span>
                  <span className="text-gray-300">/</span>
                  <span className="text-gray-500">{article.date}</span>
                </div>

                <Link href={`/${article.categorySlug}/${article.slug}`}>
                  <h3 className="text-xl font-bold leading-snug transition-colors group-hover:text-lime-700 md:text-2xl">
                    {article.title}
                  </h3>
                </Link>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {article.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4 dark:border-white/20">
                  <span className="text-xs text-gray-500">
                    {article.read}
                  </span>
                  <Link
                   href={`/${article.categorySlug}/${article.slug}`}
                    className="text-sm font-bold hover:text-lime-700"
                  >
                    Lexo më shumë →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <Link
          href="/lajme"
          className="mt-8 inline-block text-sm font-bold sm:hidden"
        >
          TË GJITHË ARTIKUJT →
        </Link>
      </section>

      {/* EDITORIAL BANNER */}
      <section className="mx-auto max-w-[1400px] px-6 py-10 md:px-10">
       <div className="lime-section flex flex-col justify-between gap-8 bg-[#c8f169] p-8 md:flex-row md:items-center md:p-12">
          <div>
           <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-black">
  KOLOSEUM
</p>
           <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-black md:text-4xl">
  Njohuri që ju ndihmojnë të kuptoni botën.
</h2>
          </div>

          <Link
            href="/rreth-nesh"
            className="w-fit border-b-2 border-black pb-2 text-sm font-bold transition-all hover:pr-2"
          >
            MËSONI MË SHUMË →
          </Link>
        </div>
      </section>

      


    </main>
  );
}
