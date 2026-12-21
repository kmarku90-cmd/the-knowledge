
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const articles = [
  {
    category: "JETË DHE STIL",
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
  { label: "Shqipëri", href: "/blog" },
  { label: "Politikë", href: "/blog" },
  { label: "Ekonomi", href: "/blog" },
  { label: "Teknologji", href: "/blog" },
  { label: "Shkencë", href: "/blog" },
  { label: "Botë", href: "/blog" },
  { label: "Kulturë", href: "/blog" },
];


export default function Home() {
  return (
    <main
      className={`${spaceGrotesk.variable} min-h-screen bg-white text-[#171717]`}
      style={{ fontFamily: "var(--font-space), sans-serif" }}
    >
      
{/* HEADER */}
<header className="mx-auto max-w-[1400px] px-6 pt-7 md:px-10">
  <div className="flex flex-col items-center justify-between gap-5 border-b border-black/10 pb-7 md:flex-row">
    <Link href="/" className="text-3xl font-bold tracking-tight md:text-4xl">
      The Knowledge<span className="text-lime-500">.</span>
    </Link>

    <div className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">
      Informacion. Perspektivë. Njohuri.
    </div>

    <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">
      PORTAL INFORMACIONI
    </div>
  </div>

  {/* NAVIGATION */}
  <nav className="flex overflow-x-auto border-b border-black/10 py-5 text-sm font-semibold">
    <div className="mx-auto flex min-w-max items-center gap-7">
      {navigation.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className={`relative py-1 transition-colors hover:text-lime-700 ${
            item.label === "Kryefaqja"
              ? "text-lime-700"
              : "text-[#171717]"
          }`}
        >
          {item.label}
          {item.label === "Kryefaqja" && (
            <span className="absolute -bottom-[21px] left-0 h-[3px] w-full bg-[#c8f169]" />
          )}
        </Link>
      ))}

      <Link
        href="/kontakt"
        className="border-l border-black/15 pl-7 text-[#171717] transition-colors hover:text-lime-700"
      >
        Kontakt
      </Link>
    </div>
  </nav>
</header>


      {/* LATEST NEWS STRIP */}
      <section className="mx-auto max-w-[1400px] px-6 pt-7 md:px-10">
        <div className="flex flex-wrap items-center gap-3 border-b border-black/10 pb-5">
          <span className="bg-[#c8f169] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider">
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
            <span className="bg-[#c8f169] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider">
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
            href="/blog/technology-changing-our-lives"
            className="mt-8 inline-flex w-fit items-center gap-3 border-b-2 border-[#c8f169] pb-2 text-sm font-bold transition-all hover:gap-5"
          >
            LEXO ARTIKULLIN <span>→</span>
          </Link>
        </div>

        <Link
          href="/blog/technology-changing-our-lives"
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
        <div className="mb-8 flex items-end justify-between border-b border-black/10 pb-5">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
              QËNDRONI TË INFORMUAR
            </p>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Artikujt e fundit
            </h2>
          </div>

          <Link
            href="/blog"
            className="hidden text-sm font-bold transition-colors hover:text-lime-600 sm:block"
          >
            TË GJITHË ARTIKUJT →
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {articles.map((article) => (
            <article key={article.slug} className="group">
              <Link
                href={`/blog/${article.slug}`}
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

                <Link href={`/blog/${article.slug}`}>
                  <h3 className="text-xl font-bold leading-snug transition-colors group-hover:text-lime-700 md:text-2xl">
                    {article.title}
                  </h3>
                </Link>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {article.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4">
                  <span className="text-xs text-gray-500">
                    {article.read}
                  </span>
                  <Link
                    href={`/blog/${article.slug}`}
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
          href="/blog"
          className="mt-8 inline-block text-sm font-bold sm:hidden"
        >
          TË GJITHË ARTIKUJT →
        </Link>
      </section>

      {/* EDITORIAL BANNER */}
      <section className="mx-auto max-w-[1400px] px-6 py-10 md:px-10">
        <div className="flex flex-col justify-between gap-8 bg-[#c8f169] p-8 md:flex-row md:items-center md:p-12">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em]">
              THE KNOWLEDGE
            </p>
            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight md:text-4xl">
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

      
{/* FOOTER */}
<footer className="mt-10 bg-[#171717] text-white">
  <div className="mx-auto max-w-[1400px] px-6 py-14 md:px-10">
    <div className="grid gap-12 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-4">

      {/* BRAND */}
      <div className="lg:col-span-2">
        <Link href="/" className="text-3xl font-bold tracking-tight">
          The Knowledge<span className="text-[#c8f169]">.</span>
        </Link>

        <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
          Një platformë informimi që sjell lajme, ide dhe perspektiva
          mbi zhvillimet që formësojnë Shqipërinë dhe botën.
        </p>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#c8f169]">
          Informacion. Perspektivë. Njohuri.
        </p>
      </div>

      {/* CATEGORIES */}
      <div>
        <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#c8f169]">
          Kategoritë
        </h3>

        <div className="flex flex-col gap-3 text-sm text-gray-300">
          <Link href="/blog" className="transition-colors hover:text-[#c8f169]">Shqipëri</Link>
          <Link href="/blog" className="transition-colors hover:text-[#c8f169]">Politikë</Link>
          <Link href="/blog" className="transition-colors hover:text-[#c8f169]">Ekonomi</Link>
          <Link href="/blog" className="transition-colors hover:text-[#c8f169]">Teknologji</Link>
          <Link href="/blog" className="transition-colors hover:text-[#c8f169]">Botë</Link>
        </div>
      </div>

      {/* INFORMATION */}
      <div>
        <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#c8f169]">
          Informacion
        </h3>

        <div className="flex flex-col gap-3 text-sm text-gray-300">
          <Link href="/rreth-nesh" className="transition-colors hover:text-[#c8f169]">
            Rreth nesh
          </Link>
          <Link href="/kontakt" className="transition-colors hover:text-[#c8f169]">
            Kontakt
          </Link>
          <Link href="/privatesia" className="transition-colors hover:text-[#c8f169]">
            Politika e privatësisë
          </Link>
          <Link href="/blog" className="transition-colors hover:text-[#c8f169]">
            Të gjithë artikujt
          </Link>
        </div>
      </div>
    </div>

    {/* COPYRIGHT */}
    <div className="flex flex-col justify-between gap-4 pt-7 text-xs text-gray-500 sm:flex-row">
      <p>© 2026 The Knowledge. Të gjitha të drejtat e rezervuara.</p>
      <p>Ndërtuar për të informuar.</p>
    </div>
  </div>
</footer>

    </main>
  );
}
