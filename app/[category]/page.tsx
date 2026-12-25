import type {Metadata} from "next";
import {Suspense} from "react";
import Link from "next/link";
import {notFound} from "next/navigation";
import {
  getPublishedSanityArticleLinks,
  getSanityArticlesInCategory,
  getSanityCategory,
} from "../sanity/queries";
import RandomArticleLinks from "../components/RandomArticleLinks";

type Props = {params: Promise<{category: string}>};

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

const categoryBottomContent: Record<
  string,
  {
    title: string;
    sidebarTitle: string;
    sidebarDescription: string;
  }
> = {
  aktualitet: {
    title: "Më shumë nga Aktualiteti",
    sidebarTitle: "Çfarë po ndodh rreth nesh?",
    sidebarDescription: "Ngjarje, zhvillime dhe çështje me interes për publikun.",
  },
  bote: {
    title: "Më shumë nga Bota",
    sidebarTitle: "Ndiqni zhvillimet që ndikojnë në botë.",
    sidebarDescription:
      "Lajme dhe analiza mbi ngjarjet ndërkombëtare, politikën dhe marrëdhëniet mes shteteve.",
  },
  edukim: {
    title: "Më shumë nga Edukimi",
    sidebarTitle: "Edukimi ndërton të ardhmen.",
    sidebarDescription:
      "Informacion dhe zhvillime nga shkollat, universitetet, metodat e të mësuarit dhe bota akademike.",
  },
  ekonomi: {
    title: "Më shumë nga Ekonomia",
    sidebarTitle: "Kuptoni më mirë zhvillimet ekonomike.",
    sidebarDescription: "Informacion dhe analiza mbi ekonominë, biznesin dhe financat.",
  },
  histori: {
    title: "Më shumë nga Historia",
    sidebarTitle: "Zbuloni historitë e së kaluarës.",
    sidebarDescription:
      "Fakte, dokumente dhe rrëfime historike nga Shqipëria dhe bota.",
  },
  kosove: {
    title: "Më shumë nga Kosova",
    sidebarTitle: "Ndiqni zhvillimet në Kosovë.",
    sidebarDescription:
      "Lajme dhe analiza mbi politikën, ekonominë dhe jetën shoqërore në Kosovë.",
  },
  kulture: {
    title: "Më shumë nga Kultura",
    sidebarTitle: "Zbuloni historitë që pasurojnë kulturën.",
    sidebarDescription:
      "Art, letërsi, muzikë dhe ide që formësojnë jetën kulturore.",
  },
  politike: {
    title: "Më shumë nga Politika",
    sidebarTitle: "Kuptoni më mirë zhvillimet politike.",
    sidebarDescription:
      "Informacion, këndvështrime dhe analiza mbi politikën dhe institucionet.",
  },
  rajoni: {
    title: "Më shumë nga Rajoni",
    sidebarTitle: "Rajoni dhe zhvillimet që na bashkojnë.",
    sidebarDescription:
      "Lajme dhe analiza nga vendet e Ballkanit Perëndimor dhe më gjerë.",
  },
  shendet: {
    title: "Më shumë nga Shëndeti",
    sidebarTitle: "Informacion për një jetë më të shëndetshme.",
    sidebarDescription:
      "Lajme dhe informacione mbi mjekësinë, shëndetin publik dhe mirëqenien.",
  },
  shkence: {
    title: "Më shumë nga Shkenca",
    sidebarTitle: "Eksploroni botën përmes shkencës.",
    sidebarDescription:
      "Zbulime, kërkime dhe njohuri nga fusha të ndryshme shkencore.",
  },
  shqiperi: {
    title: "Më shumë nga Shqipëria",
    sidebarTitle: "Kuptoni më mirë zhvillimet që ju rrethojnë.",
    sidebarDescription:
      "Informacion, këndvështrime dhe njohuri për Shqipërinë dhe botën.",
  },
  showbiz: {
    title: "Më shumë nga Showbiz",
    sidebarTitle: "Gjithçka nga bota e argëtimit.",
    sidebarDescription:
      "Muzikë, televizion, personazhe dhe histori nga skena shqiptare dhe ndërkombëtare.",
  },
  sport: {
    title: "Më shumë nga Sporti",
    sidebarTitle: "Sporti që bashkon tifozët.",
    sidebarDescription:
      "Ndiqni garat, rezultatet dhe historitë më interesante nga bota e sportit.",
  },
  teknologji: {
    title: "Më shumë nga Teknologjia",
    sidebarTitle: "Zbuloni teknologjitë që po ndryshojnë botën.",
    sidebarDescription:
      "Informacion dhe analiza mbi inovacionin dhe zhvillimet dixhitale.",
  },
  turizem: {
    title: "Më shumë nga Turizmi",
    sidebarTitle: "Zbuloni bukuritë e Shqipërisë dhe botës.",
    sidebarDescription:
      "Destinacione, udhëtime dhe histori nga bota e turizmit.",
  },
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
  const [category, articles, publishedArticleLinks] = await Promise.all([
    getSanityCategory(slug),
    getSanityArticlesInCategory(slug),
    getPublishedSanityArticleLinks(),
  ]);

  if (!category) notFound();

  const featuredArticle = articles[0];
  const remainingArticles = articles.slice(1);
  const focusArticles = articles.slice(1, 3);
  const categoryTitle = (category.navigationTitle ?? category.title)
    .toLocaleLowerCase("sq-AL")
    .replace(/^./u, (character) => character.toLocaleUpperCase("sq-AL"));
  const bottomContent = categoryBottomContent[slug];

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="mx-auto max-w-[1400px] px-6 pt-10 md:px-10 md:pt-14">
        <div className="border-b-2 border-black pb-6 dark:border-white">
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
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
              {categoryTitle}
              <span className="text-lime-600">.</span>
            </h1>
            {category.description && (
              <p className="max-w-md text-sm leading-6 text-gray-600 md:text-right">
                {category.description}
              </p>
            )}
          </div>
        </div>
      </section>

      {featuredArticle && (
        <section className="mx-auto grid max-w-[1400px] gap-8 px-6 py-10 md:grid-cols-[1.5fr_1fr] md:px-10 md:py-14">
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

          {focusArticles.length > 0 ? (
            <aside className="border-t border-black/10 pt-6 dark:border-white/20 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
                Në fokus
              </p>
              {focusArticles.map((article) => (
                <article
                  key={article._id}
                  className="mb-8 border-b border-black/10 pb-8 last:mb-0 dark:border-white/20"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-lime-700">
                    {article.categoryLabel}
                  </span>
                  <Link href={`/${article.categorySlug}/${article.slug}`}>
                    <h3 className="mt-2 text-xl font-bold leading-snug transition-colors hover:text-lime-700 md:text-2xl">
                      {article.title}
                    </h3>
                  </Link>
                  <p className="mt-4 text-sm leading-6 text-gray-600">
                    {article.description}
                  </p>
                  <p className="mt-5 text-xs text-gray-400">
                    {new Intl.DateTimeFormat("sq-AL", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      timeZone: "UTC",
                    }).format(new Date(article.publishedAt))}
                  </p>
                </article>
              ))}
            </aside>
          ) : (
            <aside className="border-t border-black/10 pt-6 dark:border-white/20 md:border-l md:border-t-0 md:pl-8 md:pt-0" />
          )}
        </section>
      )}

      <section className="mx-auto max-w-[1400px] px-6 py-10 md:px-10 md:py-14">
        <div className="mb-8 flex items-end justify-between border-b border-black/10 pb-5 dark:border-white/20">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
              {categoryTitle.toLocaleUpperCase("sq-AL")}
            </p>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Të rejat e fundit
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
              <div className="pt-5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-lime-700">
                  {article.categoryLabel}
                </p>
                <Link href={`/${article.categorySlug}/${article.slug}`}>
                  <h3 className="mt-3 text-xl font-bold leading-snug transition-colors group-hover:text-lime-700 md:text-2xl">
                    {article.title}
                  </h3>
                </Link>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {article.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {bottomContent && (
        <section className="mx-auto max-w-[1400px] px-6 py-10 md:px-10">
          <div className="grid gap-10 border-t border-black pt-8 dark:border-white md:grid-cols-[1fr_300px]">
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

            <aside className="h-fit bg-[var(--surface)] p-7">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-lime-700">
                KOLOSEUM
              </p>
              <h3 className="text-2xl font-bold leading-tight">
                {bottomContent.sidebarTitle}
              </h3>
              <p className="mt-4 text-sm leading-6 text-gray-600">
                {bottomContent.sidebarDescription}
              </p>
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
