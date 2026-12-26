import type {Metadata} from "next";
import {Suspense} from "react";
import Link from "next/link";
import Image from "next/image";
import {notFound} from "next/navigation";
import {
  getLatestSanityArticles,
  getPublishedSanityArticleLinks,
  getSanityArticlesInCategory,
  getSanityCategory,
} from "../sanity/queries";
import RandomArticleLinks from "../components/RandomArticleLinks";

type Props = {params: Promise<{category: string}>};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("sq-AL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

export const instant = false;

const categoryMetadataFallbacks: Record<string, {title: string; description: string}> = {
  aktualitet: {
    title: "Aktualiteti në Shqipëri dhe lajmet e fundit",
    description:
      "Qëndroni të informuar për aktualitetin në Shqipëri, ngjarjet kryesore, zhvillimet sociale dhe çështjet që ndikojnë në jetën e përditshme.",
  },
  bote: {
    title: "Lajmet e fundit nga bota dhe ngjarjet globale",
    description:
      "Informohuni për zhvillimet ndërkombëtare, politikën, ekonominë, diplomacinë dhe ngjarjet kryesore nga vende të ndryshme të botës çdo ditë.",
  },
  edukim: {
    title: "Lajme për edukimin, arsimin dhe zhvillimin",
    description:
      "Ndiqni zhvillimet në edukim dhe arsim, shkollat, universitetet, politikat arsimore dhe mundësitë për të mësuar e zhvilluar aftësi të reja.",
  },
  ekonomi: {
    title: "Lajmet e fundit për ekonominë shqiptare",
    description:
      "Ndiqni lajmet për ekonominë shqiptare, biznesin, financat, tregun e punës dhe vendimet ekonomike që ndikojnë te qytetarët e sipërmarrjet.",
  },
  histori: {
    title: "Histori, ngjarje dhe figura që lanë gjurmë",
    description:
      "Zbuloni histori nga e kaluara, ngjarje historike, personazhe dhe dëshmi që ndihmojnë të kuptojmë më mirë Shqipërinë dhe botën ku jetojmë.",
  },
  kosove: {
    title: "Lajme nga Kosova dhe zhvillimet më të fundit",
    description:
      "Lexoni lajmet nga Kosova, zhvillimet politike, ekonomike e sociale dhe ngjarjet kryesore me rëndësi për qytetarët dhe shqiptarët kudo.",
  },
  kulture: {
    title: "Lajme nga kultura, arti dhe aktivitetet",
    description:
      "Ndiqni lajmet nga kultura dhe arti, ekspozitat, librat, filmin, muzikën dhe aktivitetet që pasurojnë jetën kulturore në vend dhe më gjerë.",
  },
  politike: {
    title: "Lajmet e fundit nga politika në Shqipëri",
    description:
      "Ndiqni politikën shqiptare, vendimet, deklaratat dhe debatet që ndikojnë në vendimmarrje. Lajmet dhe analizat politike i gjeni në Koloseum.",
  },
  rajoni: {
    title: "Lajme nga rajoni dhe zhvillimet në Ballkan",
    description:
      "Ndiqni zhvillimet në Ballkan dhe vendet fqinje, lajmet politike, ekonomike e sociale dhe ngjarjet rajonale me ndikim në marrëdhënie.",
  },
  shendet: {
    title: "Lajme për shëndetin, mjekësinë dhe mirëqenien",
    description:
      "Lexoni lajme për shëndetin, mjekësinë, kërkimet dhe këshillat e ekspertëve, si dhe zhvillimet që lidhen me mirëqenien dhe kujdesin tuaj.",
  },
  shkence: {
    title: "Zbulime shkencore dhe lajmet më të fundit",
    description:
      "Ndiqni zbulimet shkencore, kërkimet, studimet dhe risitë në fusha të ndryshme, me lajme që shpjegojnë ndikimin e tyre në shoqëri e shkencë.",
  },
  shqiperi: {
    title: "Lajme nga Shqipëria dhe zhvillimet e ditës",
    description:
      "Lexoni lajmet nga Shqipëria, zhvillimet kryesore në vend dhe ngjarjet që ndikojnë në jetën e përditshme, me raportime të reja nga Koloseum.",
  },
  showbiz: {
    title: "Lajmet e fundit nga showbiz-i dhe personazhet",
    description:
      "Ndiqni lajmet nga showbiz-i, personazhet e njohur, artistët, muzikën, televizionin dhe zhvillimet më të fundit nga bota e argëtimit.",
  },
  sport: {
    title: "Lajmet sportive, rezultatet dhe analizat e fundit",
    description:
      "Ndiqni lajmet sportive, rezultatet, garat, ekipet dhe sportistët shqiptarë e ndërkombëtarë, si dhe analizat për zhvillimet sportive.",
  },
  teknologji: {
    title: "Lajmet e fundit nga Teknologjia dhe inovacioni",
    description:
      "Zbuloni lajmet nga teknologjia, inteligjenca artificiale, inovacioni, pajisjet dhe risitë digjitale që po ndryshojnë jetën dhe punën tonë.",
  },
  turizem: {
    title: "Lajme për turizmin dhe destinacionet turistike",
    description:
      "Zbuloni lajme për turizmin, destinacionet, udhëtimet, atraksionet dhe zhvillimet që formësojnë përvojat turistike në Shqipëri dhe më gjerë.",
  },
};

const categoryBottomContent: Record<string, {title: string}> = {
  aktualitet: {title: "Më shumë nga Aktualiteti"},
  bote: {title: "Më shumë nga Bota"},
  edukim: {title: "Më shumë nga Edukimi"},
  ekonomi: {title: "Më shumë nga Ekonomia"},
  histori: {title: "Më shumë nga Historia"},
  kosove: {title: "Më shumë nga Kosova"},
  kulture: {title: "Më shumë nga Kultura"},
  politike: {title: "Më shumë nga Politika"},
  rajoni: {title: "Më shumë nga Rajoni"},
  shendet: {title: "Më shumë nga Shëndeti"},
  shkence: {title: "Më shumë nga Shkenca"},
  shqiperi: {title: "Më shumë nga Shqipëria"},
  showbiz: {title: "Më shumë nga Showbiz"},
  sport: {title: "Më shumë nga Sporti"},
  teknologji: {title: "Më shumë nga Teknologjia"},
  turizem: {title: "Më shumë nga Turizmi"},
};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {category: slug} = await params;
  const category = await getSanityCategory(slug);

  if (!category) return {title: "Kategoria nuk u gjet | Koloseum"};

  const fallback = categoryMetadataFallbacks[slug];

  return {
    title: `${category.seo?.title ?? fallback?.title ?? category.title} | Koloseum`,
    description: category.seo?.description ?? fallback?.description ?? category.description,
    alternates: {canonical: `/${slug}`},
  };
}

export default function SanityCategoryPage({params}: Props) {
  return (
    <Suspense fallback={<CategoryLoading />}>
      <SanityCategoryContent params={params} />
    </Suspense>
  );
}

function CategoryLoading() {
  return (
    <main className="min-h-[60vh] bg-[var(--background)] text-[var(--foreground)]">
      <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-10">
        <p className="text-sm text-neutral-500">Po ngarkohen artikujt…</p>
      </section>
    </main>
  );
}

async function SanityCategoryContent({params}: Props) {
  const {category: slug} = await params;
  const [category, articles, publishedArticleLinks, latestArticles] = await Promise.all([
    getSanityCategory(slug),
    getSanityArticlesInCategory(slug),
    getPublishedSanityArticleLinks(),
    getLatestSanityArticles(slug),
  ]);

  if (!category) notFound();

  const featuredArticle = articles[0];
  const remainingArticles = articles.slice(1);
  const focusArticles = articles.slice(1, 6);
  const categoryTitle = (category.navigationTitle ?? category.title)
    .toLocaleLowerCase("sq-AL")
    .replace(/^./u, (character) => character.toLocaleUpperCase("sq-AL"));
  const bottomContent = categoryBottomContent[slug];
  const latestNewsTitle =
    bottomContent?.title.replace(/^Më shumë nga /u, "Lajmet e fundit nga ") ??
    `Lajmet e fundit nga ${categoryTitle}`;

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="mx-auto max-w-[1400px] px-6 pt-6 md:px-10 md:pt-8">
        <div className="border-b-2 border-black pb-3 dark:border-white">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-lime-700"
          >
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-black dark:hover:text-white">
                  KREU
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{categoryTitle}</li>
            </ol>
          </nav>
          <div>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              {categoryTitle}
              <span className="text-lime-600">.</span>
            </h1>
          </div>
        </div>
      </section>

      {featuredArticle && (
        <section className="mx-auto grid max-w-[1400px] gap-8 px-6 pt-4 pb-6 md:grid-cols-[1.5fr_1fr] md:px-10 md:pt-6 md:pb-8">
          <Link
            href={`/${featuredArticle.categorySlug}/${featuredArticle.slug}`}
            className="group relative block min-h-[300px] overflow-hidden bg-gray-100 md:min-h-[500px]"
            aria-label={`Artikulli i fundit: ${featuredArticle.title}`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={
                featuredArticle.imageUrl
                  ? {backgroundImage: `url('${featuredArticle.imageUrl}')`}
                  : undefined
              }
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white md:p-10">
              <span className="mb-4 inline-block bg-[#c8f169] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-black">
                Lajmi i fundit · {featuredArticle.categoryLabel}
              </span>
              <h2 className="max-w-2xl text-3xl font-bold leading-tight md:text-5xl">
                {featuredArticle.title}
              </h2>
              <p className="mt-4 hidden max-w-xl text-sm leading-6 text-white/80 md:block">
                {featuredArticle.description}
              </p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wider">
                Lexo artikullin →
              </p>
            </div>
          </Link>

          {focusArticles.length > 0 && (
            <aside>
              <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                Në fokus
              </p>
              {focusArticles.map((article) => (
                <article key={article._id} className="mb-5 last:mb-0">
                  <Link
                    href={`/${article.categorySlug}/${article.slug}`}
                    className="transition-colors hover:text-lime-700"
                  >
                    <h3 className="text-lg font-bold leading-snug md:text-xl">
                      {article.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-xs text-gray-500">
                    {formatDate(article.publishedAt)} · {article.readingTime}
                  </p>
                </article>
              ))}
            </aside>
          )}
        </section>
      )}

      <section className="mx-auto max-w-[1400px] px-6 pt-6 pb-10 md:px-10 md:pt-8 md:pb-14">
        <div className="mb-4 flex items-end justify-between border-b border-black/10 pb-2 dark:border-white/20">
          <div>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              {latestNewsTitle}
            </h2>
          </div>
          <span className="hidden text-xs font-semibold uppercase tracking-wider text-gray-400 sm:block">
            LAJME &amp; ZHVILLIME
          </span>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {remainingArticles.map((article) => (
            <article key={article._id} className="group">
              <Link
                href={`/${article.categorySlug}/${article.slug}`}
                className="block overflow-hidden bg-gray-100"
              >
                <div
                  className="aspect-[4/3] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{backgroundImage: `url('${article.imageUrl ?? ""}')`}}
                />
              </Link>
              <div className="pt-4">
                <div className="mb-2 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                  <span className="text-lime-700">
                    {article.categoryLabel}
                  </span>
                  <span className="text-gray-300">/</span>
                  <time className="text-gray-500" dateTime={article.publishedAt}>
                    {formatDate(article.publishedAt)}
                  </time>
                  <span className="text-gray-300">·</span>
                  <span className="normal-case font-normal tracking-normal text-gray-500">
                    {article.readingTime}
                  </span>
                </div>
                <Link href={`/${article.categorySlug}/${article.slug}`}>
                  <h3 className="text-base font-bold leading-snug transition-colors group-hover:text-lime-700 md:text-lg">
                    {article.title}
                  </h3>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {bottomContent && (
        <section className="mx-auto max-w-[1400px] px-6 pt-6 pb-10 md:px-10 md:pt-8">
          <div className="grid gap-10 border-t border-black pt-6 dark:border-white md:grid-cols-[1fr_300px]">
            <div>
              <h2 className="mb-6 text-2xl font-bold">{bottomContent.title}</h2>
              {articles.map((article) => (
                <Link
                  href={`/${article.categorySlug}/${article.slug}`}
                  key={article._id}
                  className="flex items-center justify-between gap-4 border-b border-black/10 py-5 transition-colors hover:text-lime-700 dark:border-white/20"
                >
                  <span className="text-base font-semibold md:text-lg">{article.title}</span>
                  <span className="text-xl">→</span>
                </Link>
              ))}
            </div>

            <aside className="h-fit">
              <section className="relative border-t border-neutral-300 pt-3 dark:border-white/20 before:absolute before:left-0 before:top-[-1px] before:h-0.5 before:w-20 before:bg-lime-600">
                <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-neutral-950 dark:text-white">
                  Lajmet e fundit
                </h2>
                <ul className="space-y-4">
                  {latestArticles.map((latestArticle) => (
                    <li key={latestArticle._id}>
                      <Link
                        href={`/${latestArticle.categorySlug}/${latestArticle.slug}`}
                        className="group grid grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-3"
                      >
                        <span className="relative aspect-[7/4] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                          {latestArticle.imageUrl && (
                            <Image
                              src={latestArticle.imageUrl}
                              alt={latestArticle.imageAlt ?? latestArticle.title}
                              fill
                              sizes="88px"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          )}
                        </span>
                        <span className="text-sm font-semibold leading-5 text-neutral-950 transition-colors group-hover:text-lime-700 dark:text-white dark:group-hover:text-lime-400">
                          {latestArticle.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </aside>
          </div>
        </section>
      )}

      <Suspense fallback={null}>
        <RandomArticleLinks
          articles={publishedArticleLinks}
          alreadyDisplayedIds={articles.map((article) => article._id)}
          count={5}
          gridColumnsClassName="sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        />
      </Suspense>
    </main>
  );
}
