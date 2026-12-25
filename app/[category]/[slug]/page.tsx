
import Link from "next/link";
import { notFound, permanentRedirect, redirect as temporaryRedirect } from "next/navigation";
import { PortableText } from "@portabletext/react";
import {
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
  {
    slug: "technology-changing-our-lives",
    category: "TEKNOLOGJI",
    categorySlug: "teknologji",
    title: "Si po ndryshon teknologjia mënyrën tonë të jetesës",
    date: "21 Dhjetor 2026",
    read: "5 min lexim",
    description:
      "Zbuloni risitë dhe zhvillimet dixhitale që po transformojnë jetën tonë të përditshme.",
    content: [
      {
        heading: "Teknologjia në jetën e përditshme",
        text: "Teknologjia është bërë një pjesë e pandashme e jetës moderne. Nga komunikimi dhe edukimi te kujdesi shëndetësor dhe argëtimi, mjetet dixhitale ndikojnë në mënyrën se si jetojmë, punojmë dhe lidhemi me të tjerët. Ato na ndihmojnë të kryejmë shumë procese më shpejt dhe të kemi akses në informacion në çdo moment.",
      },
      {
        heading: "Një botë plot inovacion",
        text: "Inteligjenca artificiale, automatizimi dhe pajisjet e ndërlidhura po krijojnë mundësi të reja. Këto zhvillime po transformojnë industri të ndryshme, duke ndryshuar mënyrën se si organizatat ofrojnë shërbime dhe zgjidhin probleme. Në të njëjtën kohë, ato ngrenë pyetje të rëndësishme mbi privatësinë, sigurinë dhe përdorimin e përgjegjshëm të teknologjisë.",
      },
      {
        heading: "Çfarë na pret në të ardhmen?",
        text: "Teknologjia do të vazhdojë të evoluojë dhe të ndikojë në pothuajse çdo aspekt të shoqërisë. Të kuptuarit e mundësive dhe sfidave që ajo sjell do të jetë gjithnjë e më i rëndësishëm. Të qëndruarit të informuar dhe të hapur ndaj njohurive të reja na ndihmon të përshtatemi me një botë që ndryshon vazhdimisht.",
      },
    ],
  },
  {
    slug: "importance-of-continuous-learning",
    category: "JETË DHE STIL",
    categorySlug: "edukim",
    title: "Rëndësia e të mësuarit gjatë gjithë jetës",
    date: "21 Dhjetor 2026",
    read: "4 min lexim",
    description:
      "Pse kureshtja, njohuritë dhe zhvillimi i vazhdueshëm janë thelbësorë në një botë që ndryshon.",
    content: [
      {
        heading: "Të mësuarit nuk ka fund",
        text: "Të mësuarit nuk kufizohet vetëm në klasa apo në arsimin formal. Çdo përvojë mund të na japë mundësinë të zbulojmë diçka të re dhe të kuptojmë më mirë botën përreth nesh. Njohuritë zhvillohen gjatë gjithë jetës, përmes punës, leximit, komunikimit dhe përvojave të përditshme.",
      },
      {
        heading: "Vlera e kureshtjes",
        text: "Kureshtja na nxit të bëjmë pyetje, të eksplorojmë fusha të panjohura dhe të shqyrtojmë këndvështrime të ndryshme. Ajo na ndihmon të jemi më të hapur ndaj ideve të reja dhe të mos ndalemi te njohuritë që kemi fituar deri tani. Në një shoqëri që ndryshon me shpejtësi, kjo është një cilësi me shumë vlerë.",
      },
      {
        heading: "Si të krijojmë një zakon të të mësuarit?",
        text: "Leximi i rregullt, kërkimi i informacionit, praktikimi i aftësive të reja dhe shkëmbimi i ideve janë disa mënyra të thjeshta për ta bërë të mësuarit pjesë të përditshmërisë. Edhe pak kohë e kushtuar çdo ditë një teme të re mund të zgjerojë njohuritë dhe të krijojë mundësi të reja në të ardhmen.",
      },
    ],
  },
  {
    slug: "understanding-the-digital-economy",
    category: "EKONOMI",
    categorySlug: "ekonomi",
    title: "Ekonomia dixhitale dhe e ardhmja e biznesit",
    date: "21 Dhjetor 2026",
    read: "6 min lexim",
    description:
      "Njihuni me mundësitë, sfidat dhe zhvillimet që po transformojnë ekonominë dhe biznesin modern.",
    content: [
      {
        heading: "Çfarë është ekonomia dixhitale?",
        text: "Ekonomia dixhitale përfshin aktivitetet ekonomike që mbështeten te teknologjitë dixhitale, platformat online, të dhënat dhe shërbimet e ndërlidhura. Ajo përfshin tregtinë elektronike, pagesat dixhitale, shërbimet online dhe shumë modele të reja biznesi që janë zhvilluar falë internetit.",
      },
      {
        heading: "Mundësi të reja për bizneset",
        text: "Platformat dixhitale u japin bizneseve mundësinë të arrijnë klientë në tregje të ndryshme, të ofrojnë shërbime të reja dhe të zhvillojnë modele më fleksibël të funksionimit. Një biznes nuk është më i kufizuar vetëm nga vendndodhja fizike. Përmes teknologjisë, edhe ndërmarrjet e vogla mund të krijojnë prezencë online dhe të konkurrojnë në tregje më të gjera.",
      },
      {
        heading: "E ardhmja e biznesit",
        text: "Transformimi dixhital po ndryshon mënyrën se si organizatat planifikojnë, komunikojnë me klientët dhe menaxhojnë aktivitetin e tyre. Aftësia për t'u përshtatur, inovacioni dhe njohuritë dixhitale po bëhen gjithnjë e më të rëndësishme. Bizneset që kuptojnë këto ndryshime do të jenë më të përgatitura për sfidat dhe mundësitë e së ardhmes.",
      },
    ],
  },
  {
    slug: "ideas-shaping-tomorrow",
    category: "SHKENCË",
    categorySlug: "shkence",
    title: "Idetë që po formësojnë të ardhmen",
    date: "21 Dhjetor 2026",
    read: "7 min lexim",
    description:
      "Një vështrim mbi zbulimet shkencore dhe idetë e reja që mund të ndikojnë në të ardhmen tonë.",
    content: [
      {
        heading: "Fuqia e zbulimeve shkencore",
        text: "Kërkimi shkencor zgjeron njohuritë tona mbi botën natyrore dhe na ndihmon të zhvillojmë zgjidhje për sfida komplekse. Përmes vëzhgimit, eksperimenteve dhe analizës së të dhënave, shkencëtarët përpiqen të kuptojnë më mirë fenomenet që ndikojnë në jetën tonë.",
      },
      {
        heading: "Inovacioni dhe kërkimi",
        text: "Zhvillimet në energji, mjekësi, informatikë dhe shkencat mjedisore po hapin mundësi të reja. Hulumtimet në energjinë e rinovueshme synojnë të përmirësojnë mënyrën se si prodhojmë energji, ndërsa përparimet në mjekësi dhe teknologji po krijojnë mjete të reja për të kuptuar dhe trajtuar sfidat e shëndetit. Këto fusha tregojnë se sa e rëndësishme është lidhja mes kërkimit dhe inovacionit.",
      },
      {
        heading: "Të mendojmë për të nesërmen",
        text: "Shkenca përparon përmes kureshtjes, provave dhe bashkëpunimit. Çdo zbulim i ri ndërtohet mbi njohuritë e mëparshme dhe mund të hapë rrugën për pyetje të tjera. Të kuptuarit e zhvillimeve shkencore na ndihmon të marrim vendime më të informuara dhe të mendojmë me më shumë përgjegjësi për të ardhmen.",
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
    robots: sanityArticle?.noIndex ? { index: false, follow: true } : undefined,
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
      const destination = managedRedirect.destination;
      const isInternalPath =
        destination.startsWith("/") &&
        !destination.startsWith("//") &&
        !destination.includes("\\");
      const isHttpUrl = /^https?:\/\//i.test(destination);

      if (!isInternalPath && !isHttpUrl) {
        throw new Error(`Invalid Sanity redirect destination for /${category}/${slug}`);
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
  const relatedArticles = sanityArticle
    ? (await getSanityArticlesInCategory(category))
        .filter((item) => item.slug !== sanityArticle.slug)
        .slice(0, 3)
    : [];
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
      <article className="mx-auto max-w-3xl px-5 pb-20 pt-10 md:px-6 md:pb-24 md:pt-24">
        <Link
          href={`/${category}`}
          className="text-sm text-neutral-500 underline underline-offset-4 transition-colors hover:text-lime-700"
        >
          ← Kthehu te {categoryLabel}
        </Link>

        <header className="mt-12 border-b border-neutral-200 pb-8 md:mt-16 md:pb-10 dark:border-neutral-800">
          <p className="text-xs font-semibold tracking-[0.25em] text-lime-700 dark:text-lime-400">
            {categoryLabel}
          </p>

          <h1 className="mt-6 text-3xl font-semibold leading-[1.2] tracking-tight text-neutral-950 dark:text-[#ededed] md:text-6xl">
            {article.title}
          </h1>

          <p className="mt-8 text-sm text-neutral-500 dark:text-neutral-400">
            {date} · {readingTime}
          </p>

          <p className="mt-7 text-lg leading-8 text-neutral-600 dark:text-neutral-300 md:mt-8 md:text-xl md:leading-relaxed">
            {article.description}
          </p>
          {articleImage && (
            <figure className="mt-8 overflow-hidden rounded-xl">
              <img
                src={articleImage}
                alt={articleImageAlt}
                className="h-auto w-full object-cover"
              />
            </figure>
          )}
        </header>

        <div className="mt-12 space-y-12">
          {sanityArticle ? (
            <div className="space-y-12">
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
                      <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-[#ededed]">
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
        </div>

        <div className="mt-16 border-t border-neutral-200 pt-8 dark:border-neutral-800">
          <Link
            href="/lajme"
            className="text-sm font-medium text-neutral-700 underline underline-offset-4 transition-colors hover:text-lime-700 dark:text-neutral-300 dark:hover:text-lime-400"
          >
            ← Zbuloni artikuj të tjerë
          </Link>
        </div>

        {relatedArticles.length > 0 && (
          <section className="mt-20 border-t border-neutral-200 pt-10 dark:border-neutral-800">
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
      </article>
    </main>
  );
}
