import { Suspense } from "react";
import Link from "next/link";
import {getPublishedSanityArticles} from "../sanity/queries";

export const metadata = {
  robots: {
    index: false,
    follow: true,
  },
};

type SearchPageProps = {
  searchParams: Promise<{ q?: string | string[] }>;
};

export const instant = false;

type SearchableArticle = {
  title: string;
  description: string;
  category: string;
  categorySlug: string;
  slug: string;
};

const categories = [
  { name: "Shqipëri", href: "/shqiperi" },
  { name: "Politikë", href: "/politike" },
  { name: "Aktualitet", href: "/aktualitet" },
  { name: "Ekonomi", href: "/ekonomi" },
  { name: "Kosovë", href: "/kosove" },
  { name: "Rajoni", href: "/rajoni" },
  { name: "Botë", href: "/bote" },
  { name: "Sport", href: "/sport" },
  { name: "Teknologji", href: "/teknologji" },
  { name: "Shkencë", href: "/shkence" },
  { name: "Shëndet", href: "/shendet" },
  { name: "Kulturë", href: "/kulture" },
  { name: "Histori", href: "/histori" },
  { name: "Showbiz", href: "/showbiz" },
  { name: "Turizëm", href: "/turizem" },
  { name: "Edukim", href: "/edukim" },
];

const articles: SearchableArticle[] = [
  {
    title: "Pa surpriza në Gjirokastër: Rama konfirmon katër kryebashkiakët aktualë për 9 majin",
    description: "Edi Rama konfirmoi mbështetjen e Partisë Socialiste për katër kryetarët aktualë të bashkive të qarkut të Gjirokastrës.",
    category: "Politikë",
    categorySlug: "politike",
    slug: "rama-konfirmon-kater-kryebashkiaket-e-gjirokastres-per-9-majin",
  },
  {
    title: "Si po ndryshon teknologjia mënyrën tonë të jetesës",
    description: "Zhvillimet teknologjike dhe risitë dixhitale që po transformojnë jetën e përditshme.",
    category: "Teknologji",
    categorySlug: "teknologji",
    slug: "technology-changing-our-lives",
  },
  {
    title: "Rëndësia e të mësuarit gjatë gjithë jetës",
    description: "Pse kureshtja dhe zhvillimi i vazhdueshëm i njohurive mbeten thelbësore.",
    category: "Edukim",
    categorySlug: "edukim",
    slug: "importance-of-continuous-learning",
  },
  {
    title: "Ekonomia dixhitale dhe e ardhmja e biznesit",
    description: "Mundësitë, sfidat dhe zhvillimet që po transformojnë ekonominë dhe biznesin.",
    category: "Ekonomi",
    categorySlug: "ekonomi",
    slug: "understanding-the-digital-economy",
  },
  {
    title: "Idetë që po formësojnë të ardhmen",
    description: "Zbulimet shkencore dhe idetë e reja që mund të ndikojnë në të ardhmen.",
    category: "Shkencë",
    categorySlug: "shkence",
    slug: "ideas-shaping-tomorrow",
  },
];

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("sq")
    .trim();
}

async function SearchResults({
  searchParams,
}: SearchPageProps) {
  const params = await searchParams;
  const query = Array.isArray(params.q) ? params.q[0] ?? "" : params.q ?? "";
  const normalizedQuery = normalize(query);
  const sanityArticles = await getPublishedSanityArticles();
  const searchableArticles: SearchableArticle[] = [
    ...sanityArticles.map((article) => ({
      title: article.title,
      description: article.description,
      category: article.categoryLabel,
      categorySlug: article.categorySlug,
      slug: article.slug,
    })),
    ...articles.filter(
      (article) =>
        article.slug ===
        "rama-konfirmon-kater-kryebashkiaket-e-gjirokastres-per-9-majin",
    ),
  ];

  const matchingArticles = normalizedQuery
    ? searchableArticles.filter((article) =>
        normalize(`${article.title} ${article.description} ${article.category}`).includes(normalizedQuery),
      )
    : [];
  const matchingCategories = normalizedQuery
    ? categories.filter((category) => normalize(category.name).includes(normalizedQuery))
    : [];

  return (
    <main className="min-h-[60vh] bg-[var(--background)] text-[var(--foreground)]">
      <section className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime-700">KOLOSEUM / KËRKIMI</p>
        <h1 className="mt-3 text-3xl font-bold md:text-5xl">Rezultatet e kërkimit</h1>
        {query ? (
          <p className="mt-3 text-neutral-600 dark:text-neutral-300">
            Kërkimi për <span className="font-semibold text-[var(--foreground)]">“{query}”</span>
          </p>
        ) : (
          <p className="mt-3 text-neutral-600 dark:text-neutral-300">Shkruani një fjalë ose temë në fushën e kërkimit.</p>
        )}

        {normalizedQuery && matchingArticles.length === 0 && matchingCategories.length === 0 ? (
          <p className="mt-10 rounded-lg border border-neutral-200 p-6 dark:border-neutral-700">
            Nuk u gjet asnjë lajm ose kategori për këtë kërkim. Provoni një fjalë tjetër.
          </p>
        ) : null}

        {matchingArticles.length > 0 && (
          <section className="mt-10" aria-labelledby="article-results">
            <h2 id="article-results" className="mb-4 text-xl font-bold">Lajme dhe artikuj ({matchingArticles.length})</h2>
            <div className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-neutral-700 dark:border-neutral-700">
              {matchingArticles.map((article) => (
                <article key={article.slug} className="py-5">
                  <Link href={`/${article.categorySlug}/${article.slug}`} className="text-lg font-semibold hover:text-lime-700 dark:hover:text-lime-400">
                    {article.title}
                  </Link>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wide text-lime-700">{article.category}</p>
                  <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-300">{article.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {matchingCategories.length > 0 && (
          <section className="mt-10" aria-labelledby="category-results">
            <h2 id="category-results" className="mb-4 text-xl font-bold">Kategoritë ({matchingCategories.length})</h2>
            <div className="flex flex-wrap gap-3">
              {matchingCategories.map((category) => (
                <Link key={category.href} href={category.href} className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold hover:border-lime-600 hover:text-lime-700 dark:border-neutral-700 dark:hover:text-lime-400">
                  {category.name} →
                </Link>
              ))}
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-[60vh] bg-[var(--background)] text-[var(--foreground)]">
          <section className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
            <h1 className="text-3xl font-bold md:text-5xl">Duke kërkuar…</h1>
          </section>
        </main>
      }
    >
      <SearchResults searchParams={searchParams} />
    </Suspense>
  );
}
