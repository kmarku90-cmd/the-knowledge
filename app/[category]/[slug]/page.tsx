
import {sanityImageProps} from "../../sanity/image";
import Link from "next/link";
import Image from "next/image";
import { notFound, permanentRedirect, redirect as temporaryRedirect } from "next/navigation";
import { PortableText } from "@portabletext/react";
import {
  getLatestSanityArticles,
  getSanityArticle,
  getSanityArticlesInCategory,
  getSanityRedirect,
} from "../../sanity/queries";

const articles = [
  {
    slug: "rama-konfirmon-kater-kryebashkiaket-e-gjirokastres-per-9-majin",
    category: "POLITIKË",
    categorySlug: "politike",
    title: "Pa surpriza në Gjirokastër: Rama konfirmon katër kryebashkiakët aktualë për 9 majin",
    image: "/Rama konfirmon katër kryebashkiakët aktualë për 9 majin.webp",
    metaTitle: "Rama konfirmon 4 kandidatët e PS-së në Gjirokastër për 9 majin",
    metaDescription:
      "Edi Rama konfirmon Flamur Golemin, Alma Hoxhën, Gramoz Sakon dhe Dhimitraq Tolin për zgjedhjet e 9 majit 2027, në kontekstin e reformës territoriale dhe çështjes së pronave.",
    date: "23 Dhjetor 2026",
    read: "4 min lexim",
    description:
      "Edi Rama konfirmoi mbështetjen e Partisë Socialiste për katër kryetarët aktualë të bashkive të qarkut të Gjirokastrës, në zgjedhjet vendore të 9 majit 2027.",
    content: [
      {
        heading: "Katër kandidatë, pa ndryshime",
        text: "Në takimin me Asamblenë e Partisë Socialiste të qarkut të Gjirokastrës, të mbajtur në Dropull më 23 dhjetor, kryeministri Edi Rama konfirmoi se PS-ja do të mbështesë të katër drejtuesit aktualë për zgjedhjet vendore të 9 majit 2027. Flamur Golemi do të rikandidojë në Gjirokastër, Alma Hoxha në Përmet, Gramoz Sako në Tepelenë dhe Dhimitraq Toli në Dropull. Rama vlerësoi punën e tyre dhe tha se takimi nuk synonte të shënonte nisjen e fushatës.",
      },
      {
        heading: "Riorganizimi territorial ndryshon shkallën e bashkive",
        text: "Pas riorganizimit territorial, qarku kalon nga shtatë në katër bashki. Gjirokastrës i bashkohet Libohova, Përmetit Këlcyra, ndërsa Tepelenës Memaliaj; Dropulli mbetet më vete. Rama tha se zgjerimi i territorit sjell përgjegjësi më të mëdha për drejtuesit vendorë.",
      },
      {
        heading: "Garanci për të drejtat e pronësisë",
        text: "Duke folur në Dropull, ku jeton një pjesë e rëndësishme e minoritetit grek, Rama u zotua se qeveria do të vazhdojë mbështetjen për zonat minoritare dhe do të punojë që çdo qytetar me origjinë greke të marrë atë që i takon lidhur me të drejtat e pronësisë. Ai e përshkroi pronësinë si një çështje që prek edhe qytetarë të tjerë në zonën e Bregut.",
      },
      {
        heading: "Negociatat me BE-në dhe protesta e 31 dhjetorit",
        text: "Rama tha se zgjedhjet e parakohshme do të ndërprisnin punën për negociatat e anëtarësimit të Shqipërisë në Bashkimin Evropian. Ai iu referua gjithashtu protestës së paralajmëruar për 31 dhjetor, duke kritikuar deklaratat për djegien e Tiranës dhe duke i cilësuar ato si kërcënime. Këto ishin vlerësimet e kryeministrit gjatë takimit.",
      },
    ],
  },
        ];

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const sanityArticle = await getSanityArticle(category, slug);
  const editorialArticle = articles.find(
    (item) =>
      item.slug === slug &&
      item.categorySlug === category &&
      item.slug === "rama-konfirmon-kater-kryebashkiaket-e-gjirokastres-per-9-majin"
  );
  const article = sanityArticle ?? editorialArticle;

  if (!article) {
    return {
      title: "Artikulli nuk u gjet | Koloseum",
      robots: { index: false, follow: false },
    };
  }

  const title =
    sanityArticle?.seoTitle ??
    ("metaTitle" in article && article.metaTitle ? article.metaTitle : article.title);
  const description =
    sanityArticle?.seoDescription ??
    ("metaDescription" in article && article.metaDescription
      ? article.metaDescription
      : article.description);
  const canonical = sanityArticle?.canonicalUrl ?? `/${category}/${slug}`;
  const socialImage = sanityArticle?.seoImageUrl ?? sanityArticle?.imageUrl;

  return {
    title: `${title} | Koloseum`,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      type: "article",
      siteName: "Koloseum",
      locale: "sq_AL",
      images: socialImage ? [socialImage] : undefined,
    },
  };
}

const heroImageWidths = [480, 640, 800, 1080, 1400, 1800];

export function generateStaticParams() {
  return articles
    .filter((article) => article.slug === "rama-konfirmon-kater-kryebashkiaket-e-gjirokastres-per-9-majin")
    .map((article) => ({
      category: article.categorySlug,
      slug: article.slug,
    }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;

  const sanityArticle = await getSanityArticle(category, slug);
  const editorialArticle = articles.find(
    (item) =>
      item.slug === slug &&
      item.categorySlug === category &&
      item.slug === "rama-konfirmon-kater-kryebashkiaket-e-gjirokastres-per-9-majin"
  );

  if (!sanityArticle && !editorialArticle) {
    const managedRedirect = await getSanityRedirect(`/${category}/${slug}`);

    if (managedRedirect) {
      const destination = managedRedirect.destination.trim();
      const hasControlChars = /[\r\n\t]/.test(destination);
      const isInternalPath =
        destination.startsWith("/") &&
        !destination.startsWith("//") &&
        !destination.includes("\\");
      const isHttpUrl = /^https?:\/\//i.test(destination);

      if (hasControlChars || (!isInternalPath && !isHttpUrl)) {
        notFound();
      }

      if (managedRedirect.status === "permanent") {
        permanentRedirect(destination);
      }

      temporaryRedirect(destination);
    }

    notFound();
  }

  const article = sanityArticle ?? editorialArticle;
  if (!article) notFound();

  const categoryLabel =
    sanityArticle?.categoryLabel ??
    ("category" in article ? article.category : "");
  const date = sanityArticle
    ? new Intl.DateTimeFormat("sq-AL", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(sanityArticle.publishedAt))
    : ("date" in article ? article.date : "");
  const readingTime = sanityArticle?.readingTime ?? ("read" in article ? article.read : "");
  const articleImage =
    sanityArticle?.imageUrl ?? ("image" in article ? article.image : undefined);
  const articleImageAlt = sanityArticle?.imageAlt ?? article.title;
  const [relatedArticles, latestArticles] = await Promise.all([
    sanityArticle
      ? getSanityArticlesInCategory(category).then((categoryArticles) =>
          categoryArticles
            .filter((item) => item.slug !== sanityArticle.slug)
            .slice(0, 3),
        )
      : Promise.resolve([]),
    getLatestSanityArticles(category, slug),
  ]);
  const articleUrl = sanityArticle?.canonicalUrl
    ? new URL(sanityArticle.canonicalUrl, "https://koloseum.net").toString()
    : `https://koloseum.net/${category}/${slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.description,
    datePublished: sanityArticle?.publishedAt,
    dateModified: sanityArticle?._updatedAt,
    image: sanityArticle?.seoImageUrl ?? sanityArticle?.imageUrl,
    author: sanityArticle?.author
      ? {
          "@type": "Person",
          name: sanityArticle.author.name,
        }
      : undefined,
    publisher: {
      "@type": "Organization",
      name: "Koloseum",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
  };

  return (
    <main className="min-h-screen bg-white text-neutral-950 dark:bg-[var(--background)] dark:text-[#ededed]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <article className="mx-auto grid max-w-[1400px] gap-y-2 lg:grid-cols-[minmax(0,4fr)_minmax(200px,1fr)] lg:gap-x-3 lg:px-6">
        <header className="mx-auto w-full max-w-[56rem] px-5 pt-4 pb-0 md:px-6 md:pt-5 md:pb-2 lg:col-start-1 lg:row-start-1 lg:max-w-none">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-bold uppercase tracking-[0.2em] text-lime-700"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-black dark:hover:text-white">
                  KREU
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/lajme"
                  className="transition-colors hover:text-black dark:hover:text-white"
                >
                  LAJME
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={`/${category}`}
                  className="transition-colors hover:text-black dark:hover:text-white"
                >
                  {categoryLabel.toLocaleUpperCase("sq-AL")}
                </Link>
              </li>
            </ol>
          </nav>

          <h1 className="mt-3 text-[25px] font-semibold leading-[1.2] tracking-tight text-neutral-950 dark:text-[#ededed] md:mt-4 lg:text-[40px]">
            {article.title}
          </h1>

          <p className="mt-2.5 text-sm text-neutral-500 dark:text-neutral-400">
            {sanityArticle?.author?.name && (
              <>
                Nga{" "}
                <Link
                  href={`/redaksia#${sanityArticle.author.slug}`}
                  className="font-semibold text-neutral-700 transition-colors hover:text-lime-700 dark:text-neutral-300 dark:hover:text-lime-400"
                >
                  {sanityArticle.author.name}
                </Link>
                {" · "}
              </>
            )}
            {date} · {readingTime}
          </p>

          <p className="mt-7 text-lg leading-8 text-neutral-600 dark:text-neutral-300 md:mt-8 md:text-xl md:leading-relaxed">
            {article.description}
          </p>
          {articleImage && (
            <figure className="mt-4 overflow-hidden rounded-xl">
              <img
                {...sanityImageProps(articleImage, heroImageWidths)}
                sizes="(min-width: 1400px) 1070px, (min-width: 1024px) 78vw, (min-width: 896px) 848px, 100vw"
                fetchPriority="high"
                alt={articleImageAlt}
                className="h-auto w-full object-cover"
              />
            </figure>
          )}
        </header>

        <div className="mx-auto w-full max-w-[56rem] space-y-8 px-5 md:px-6 lg:col-start-1 lg:row-start-2 lg:max-w-none">
          {sanityArticle ? (
            <div className="space-y-5">
              <PortableText
                value={sanityArticle.body}
                components={{
                  list: {
                    bullet: ({children}) => (
                      <ul className="my-5 ml-6 list-disc space-y-2 text-lg leading-8 text-neutral-600 dark:text-neutral-300">
                        {children}
                      </ul>
                    ),
                    number: ({children}) => (
                      <ol className="my-5 ml-6 list-decimal space-y-2 text-lg leading-8 text-neutral-600 dark:text-neutral-300">
                        {children}
                      </ol>
                    ),
                  },
                  listItem: {
                    bullet: ({children}) => <li className="pl-1">{children}</li>,
                    number: ({children}) => <li className="pl-1">{children}</li>,
                  },
                  block: {
                    h2: ({children}) => (
                      <h2 className="mt-12 mb-0 text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#ededed]">
                        {children}
                      </h2>
                    ),
                    h3: ({children}) => (
                      <h3 className="mt-8 text-xl font-semibold tracking-tight text-neutral-950 dark:text-[#ededed]">
                        {children}
                      </h3>
                    ),
                    normal: ({children}) => (
                      <p className="mt-5 text-lg leading-8 text-neutral-600 dark:text-neutral-300">
                        {children}
                      </p>
                    ),
                  },
                }}
              />
            </div>
          ) : (
            editorialArticle?.content.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#ededed]">
                  {section.heading}
                </h2>
                {section.text && (
                  <p className="mt-5 text-lg leading-8 text-neutral-600 dark:text-neutral-300">
                    {section.text}
                  </p>
                )}
              </section>
            ))
          )}
        <div className="mt-8 pt-4">
          <Link
            href="/lajme"
            className="text-sm font-medium text-neutral-700 underline underline-offset-4 transition-colors hover:text-lime-700 dark:text-neutral-300 dark:hover:text-lime-400"
          >
            ← Zbuloni artikuj të tjerë
          </Link>
        </div>

        {relatedArticles.length > 0 && (
          <section className="mt-8 pt-6">
            <h2 className="text-xl font-bold tracking-tight text-neutral-950 dark:text-white">
              POSTIME TË NGJASHME
            </h2>

            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {relatedArticles.map((related) => (
                <Link
                  key={related.slug}
                  href={`/${related.categorySlug}/${related.slug}`}
                  className="group"
                >
                  <p className="text-xs font-semibold tracking-wider text-lime-700 dark:text-lime-400">
                    {related.categoryLabel}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-neutral-950 transition-colors group-hover:text-lime-700 dark:text-white dark:group-hover:text-lime-400">
                    {related.title}
                  </h3>
                  <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
                    {new Intl.DateTimeFormat("sq-AL", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      timeZone: "UTC",
                    }).format(new Date(related.publishedAt))}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
        </div>
        <aside className="mx-auto mt-6 w-full max-w-3xl px-5 md:px-6 lg:col-start-2 lg:row-start-2 lg:mx-0 lg:mt-0 lg:max-w-none lg:px-0">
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
      </article>
    </main>
  );
}
