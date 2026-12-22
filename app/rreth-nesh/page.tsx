
import Link from "next/link";

export default function About() {
  return (
    <main className="min-h-screen bg-white px-6 py-12 text-neutral-900">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm underline">
          ← Kthehu në faqen kryesore
        </Link>

        <section className="mt-24 max-w-3xl">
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

          <div className="mt-12">
            <Link
              href="/lajmet"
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
