import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import {sanityImageProps} from "../sanity/image";
import {getSanityAuthors} from "../sanity/queries";

export const metadata = {
  title: "Redaksia – Kush e përgatit Koloseum",
  description: "Njihuni me redaksinë e Koloseum dhe mësoni si të na kontaktoni për lajme, sugjerime dhe korrigjime.",
  alternates: { canonical: "/redaksia" },
};

const email = "koloseumofficial@gmail.com";

export default async function Newsroom() {
  const authors = await getSanityAuthors();

  return (
    <main className="min-h-screen bg-white px-6 pt-4 pb-12 text-neutral-900 md:pt-5">
      <div className="mx-auto max-w-4xl">
        <Breadcrumbs current="Redaksia" />

        <section className="mt-8">
          <p className="text-sm uppercase tracking-widest text-neutral-500">
            Kush jemi
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight">Redaksia</h1>

          <p className="mt-8 text-xl leading-relaxed text-neutral-700">
            Redaksia e KOLOSEUM përgatit lajme dhe informacione nga
            Shqipëria, Kosova, rajoni dhe bota.
          </p>

          {authors.length > 0 && (
            <ul className="mt-12 grid gap-8 sm:grid-cols-2">
              {authors.map((author) => (
                <li
                  key={author._id}
                  id={author.slug}
                  className="scroll-mt-40 border-t border-neutral-200 pt-6"
                >
                  {author.portraitUrl && (
                    <img
                      {...sanityImageProps(author.portraitUrl, [96, 192, 288])}
                      sizes="96px"
                      loading="lazy"
                      alt={author.name}
                      className="mb-4 h-24 w-24 rounded-full object-cover"
                    />
                  )}
                  <h2 className="text-xl font-semibold text-neutral-900">
                    {author.name}
                  </h2>
                  {author.jobTitle && (
                    <p className="mt-1 text-sm text-neutral-500">
                      {author.jobTitle}
                    </p>
                  )}
                  {author.bio && (
                    <p className="mt-3 whitespace-pre-line leading-relaxed text-neutral-600">
                      {author.bio}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}

          <section className="mt-12 border-t border-neutral-200 pt-8">
            <h2 className="text-2xl font-semibold tracking-tight">
              Kontaktoni redaksinë
            </h2>
            <p className="mt-4 leading-relaxed text-neutral-600">
              Për lajme, sugjerime ose për të raportuar një gabim, na shkruani në{" "}
              {email}. Mënyra se si punojmë përshkruhet te{" "}
              <Link href="/politika-editoriale" className="underline underline-offset-4">
                Politika editoriale
              </Link>
              .
            </p>
          </section>
        </section>
      </div>
    </main>
  );
}
