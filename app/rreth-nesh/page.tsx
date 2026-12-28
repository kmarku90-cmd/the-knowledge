
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";

export const metadata = {
  title: "Rreth Nesh – Mësoni më shumë për Koloseum",
  description: "Mësoni më shumë për Koloseum, portalin informativ që sjell lajme nga Shqipëria, Kosova dhe bota, me fokus te aktualiteti dhe informimi.",
  alternates: { canonical: "/rreth-nesh" },
};

export default function About() {
  return (
    <main className="min-h-screen bg-white px-6 pt-4 pb-12 text-neutral-900 md:pt-5">
      <div className="mx-auto max-w-5xl">
        <Breadcrumbs current="Rreth nesh" />

        <section className="mt-8 max-w-3xl">
          <p className="text-sm uppercase tracking-widest text-neutral-500">
            Kush jemi
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight">
            Rreth nesh
          </h1>

          <p className="mt-8 text-xl leading-relaxed text-neutral-700">
            Mirë se vini në KOLOSEUM, një platformë informative
            e krijuar për të sjellë lajme, zhvillime dhe informacione
            nga Shqipëria, Kosova dhe bota.
          </p>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Ne synojmë të informojmë lexuesit përmes përmbajtjeve
            mbi aktualitetin, politikën, ekonominë, teknologjinë,
            kulturën, sportin dhe fusha të tjera me interes publik.
          </p>

          <p className="mt-6 leading-relaxed text-neutral-600">
            Besojmë se informimi është thelbësor për të kuptuar
            zhvillimet që na rrethojnë. KOLOSEUM synon të jetë
            një hapësirë ku lexuesit mund të ndjekin informacionin
            dhe të zbulojnë perspektiva të ndryshme.
          </p>

          <section className="mt-12 border-t border-neutral-200 pt-8">
            <h2 className="text-2xl font-semibold tracking-tight">
              Parimet tona editoriale
            </h2>
            <ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed text-neutral-600">
              <li>Synojmë të verifikojmë informacionin dhe të mbështetemi te burime të besueshme.</li>
              <li>Synojmë të dallojmë raportimin faktik nga komentet dhe opinionet.</li>
              <li>Përpiqemi t’i paraqesim temat me saktësi, drejtësi dhe kontekst.</li>
              <li>Kur konstatojmë gabime materiale, synojmë t’i korrigjojmë.</li>
            </ul>
          </section>

          <div className="mt-12">
            <Link
              href="/lajme"
              className="border-b border-neutral-900 pb-1 text-sm font-medium"
            >
              Lexoni lajmet →
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
