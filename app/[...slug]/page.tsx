import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {resolveSanityRedirect} from "../sanity/redirect";

export const instant = false;

export const metadata: Metadata = {
  title: "Faqja nuk u gjet | Koloseum",
  robots: {index: false, follow: false},
};

export default async function CatchAllRedirectPage({
  params,
}: {
  params: Promise<{slug: string[]}>;
}) {
  const {slug} = await params;
  await resolveSanityRedirect(`/${slug.join("/")}`);
  notFound();
}
