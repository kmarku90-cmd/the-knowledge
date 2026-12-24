
import Link from "next/link";
import { getSanityArticlesInCategory } from "../sanity/queries";

export const metadata = {
  title: "Lajmet e fundit nga politika në Shqipëri | Koloseum",
  description: "Ndiqni politikën shqiptare, vendimet, deklaratat dhe debatet që ndikojnë në vendimmarrje. Lajmet dhe analizat politike i gjeni në Koloseum.",
  alternates: { canonical: "/politike" },
};

const articles = [
  {
    category: "POLITIKË",
    date: "23 Dhjetor 2026",
    title: "Pa surpriza në Gjirokastër: Rama konfirmon katër kryebashkiakët aktualë për 9 majin",
    description:
      "Edi Rama konfirmoi mbështetjen e Partisë Socialiste për katër kryetarët aktualë të bashkive të qarkut të Gjirokastrës, në zgjedhjet vendore të 9 majit 2027.",
    image:
      "/Rama konfirmon katër kryebashkiakët aktualë për 9 majin.webp",
    href: "/politike/rama-konfirmon-kater-kryebashkiaket-e-gjirokastres-per-9-majin",
  },
  {
    category: "POLITIKË",
    date: "22 Dhjetor 2026",
    title: "Debatet dhe zhvillimet në skenën politike",
    description:
      "Një vështrim mbi diskutimet dhe zhvillimet që ndikojnë në jetën politike.",
    image:
      "https://images.unsplash.com/photo-1520869562399-e772f042f422?auto=format&fit=crop&w=900&q=85",
  },
  {
    category: "INSTITUCIONE",
    date: "22 Dhjetor 2026",
    title: "Vendimmarrja dhe roli i institucioneve",
    description:
      "Një vështrim mbi institucionet dhe proceset e vendimmarrjes publike.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
  },
  {
    category: "ANALIZË",
    date: "21 Dhjetor 2026",
    title: "Çështjet që po formësojnë debatin publik",
    description:
      "Temat dhe qëndrimet që janë pjesë e diskutimit politik dhe shoqëror.",
    image:
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=900&q=85",
  },
];

const albanianMonths: Record<string, number> = {
  Janar: 0,
  Shkurt: 1,
  Mars: 2,
  Prill: 3,
  Maj: 4,
  Qershor: 5,
  Korrik: 6,
  Gusht: 7,
  Shtator: 8,
  Tetor: 9,
  Nëntor: 10,
  Dhjetor: 11,
};

function dateValue(date: string) {
  const [day, month, year] = date.split(" ");
  return Date.UTC(Number(year), albanianMonths[month] ?? 0, Number(day));
}

const newestArticle = [...articles].sort(
  (first, second) => dateValue(second.date) - dateValue(first.date),
)[0];

function getArticleHref(article: {href?: string}): string {
  return "href" in article && typeof article.href === "string"
    ? article.href
    : "/lajme";
}
const latestArticles = [
  "Zhvillimet e fundit politike",
  "Vendimet dhe nismat e reja",
  "Debatet në institucionet publike",
  "Çështjet kryesore të ditës",
];

export default async function PolitikePage() {
  const sanityArticles = await getSanityArticlesInCategory("politike");
  const publishedArticles = sanityArticles.map((article) => ({
    category: article.categoryLabel,
    date: new Intl.DateTimeFormat("sq-AL", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(article.publishedAt)),
    title: article.title,
    description: article.description,
    image: article.imageUrl ?? "",
    href: `/${article.categorySlug}/${article.slug}`,
  }));
  const visibleArticles = publishedArticles.length > 0 ? publishedArticles : articles;
  const leadArticle = visibleArticles[0] ?? newestArticle;

  return (
    <main className="min-h-screen bg-white text-[var(--foreground)]">

      {/* CATEGORY INTRO */}
      <section className="mx-auto max-w-[1400px] px-6 pt-10 md:px-10 md:pt-14">
        <div className="border-b-2 border-black pb-6 dark:border-white">
          <nav aria-label="Breadcrumb" className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-lime-700">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="transition-colors hover:text-black dark:hover:text-white">KREU</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">POLITIKË</li>
            </ol>
          </nav>

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
              Politikë<span className="text-lime-600">.</span>
            </h1>

            <p className="max-w-md text-sm leading-6 text-gray-600 md:text-right">
              Lajmet, zhvillimet dhe vendimet kryesore nga politika.
              Informacion dhe analiza mbi çështjet që kanë rëndësi publike.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      <section className="mx-auto grid max-w-[1400px] gap-8 px-6 py-10 md:grid-cols-[1.5fr_1fr] md:px-10 md:py-14">

        <Link
          href={getArticleHref(leadArticle)}
          className="group relative block min-h-[300px] overflow-hidden bg-gray-100 md:min-h-[500px]"
        >
          <div
            className={`absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 ${
              leadArticle.image ? "" : "bg-gradient-to-br from-neutral-800 via-neutral-700 to-lime-900"
            }`}
            style={leadArticle.image ? { backgroundImage: `url('${leadArticle.image}')` } : undefined}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

          <div className="absolute bottom-0 left-0 p-6 text-white md:p-10">
            <span className="mb-4 hidden bg-[#c8f169] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-black md:inline-block">
              Lajmi i fundit · {leadArticle.category}
            </span>

            <h2 className="max-w-2xl text-2xl font-bold leading-tight md:text-5xl">
              {leadArticle.title}
            </h2>

            <p className="mt-4 hidden max-w-xl text-sm leading-6 text-white/80 md:block">
              {leadArticle.description}
            </p>

            <p className="mt-5 hidden text-xs font-semibold uppercase tracking-wider md:block">
              LEXO ARTIKULLIN →
            </p>
          </div>
        </Link>

        <div className="flex flex-col justify-between border-t border-black/10 pt-6 dark:border-white/20 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <div>
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
              NË FOKUS
            </p>

            {visibleArticles.slice(1, 3).map((article) => (
              <article
                key={article.title}
                className="mb-7 border-b border-black/10 pb-7 dark:border-white/20"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-lime-700">
                  {article.category}
                </span>

                <Link href={getArticleHref(article)}>
                  <h3 className="mt-2 text-2xl font-bold leading-snug transition-colors hover:text-lime-700">
                    {article.title}
                  </h3>
                </Link>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {article.description}
                </p>

                <p className="mt-4 text-xs text-gray-400">
                  {article.date}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST NEWS */}
      <section className="mx-auto max-w-[1400px] px-6 py-10 md:px-10 md:py-14">
        <div className="mb-8 flex items-end justify-between border-b border-black/10 pb-5 dark:border-white/20">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
              POLITIKË
            </p>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Të rejat e fundit
            </h2>
          </div>
          <span className="hidden text-xs font-semibold uppercase tracking-wider text-gray-400 sm:block">
            LAJME & ZHVILLIME
          </span>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {visibleArticles.slice(1).map((article) => (
            <article key={article.title} className="group">
              <Link href={getArticleHref(article)} className="block overflow-hidden bg-gray-100">
                <div
                  className="aspect-[4/3] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${article.image}')` }}
                />
              </Link>

              <div className="pt-5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-lime-700">
                  {article.category}
                </p>

                <Link href={getArticleHref(article)}>
                  <h3 className="mt-3 text-xl font-bold leading-snug transition-colors group-hover:text-lime-700 md:text-2xl">
                    {article.title}
                  </h3>
                </Link>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {article.description}
                </p>

                <p className="mt-5 border-t border-black/10 pt-4 text-xs text-gray-500 dark:border-white/20">
                  {article.date}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* MORE NEWS */}
      <section className="mx-auto max-w-[1400px] px-6 py-10 md:px-10">
        <div className="grid gap-10 border-t border-black pt-8 dark:border-white md:grid-cols-[1fr_300px]">

          <div>
            <h2 className="mb-6 text-2xl font-bold">
              Më shumë nga politika
            </h2>

            {latestArticles.map((title) => (
              <Link
                href="/lajme"
                key={title}
                className="flex items-center justify-between gap-4 border-b border-black/10 py-5 transition-colors hover:text-lime-700 dark:border-white/20"
              >
                <span className="text-base font-semibold md:text-lg">
                  {title}
                </span>
                <span className="text-xl">→</span>
              </Link>
            ))}
          </div>

          <aside className="h-fit bg-[var(--surface)] p-7">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-lime-700">
              KOLOSEUM
            </p>
            <h3 className="text-2xl font-bold leading-tight">
              Kuptoni më mirë zhvillimet politike.
            </h3>
            <p className="mt-4 text-sm leading-6 text-gray-600">
              Informacion, këndvështrime dhe analiza mbi politikën dhe institucionet.
            </p>
          </aside>

        </div>
      </section>

    </main>
  );
}
