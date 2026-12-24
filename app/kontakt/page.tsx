
import Link from "next/link";

export const metadata = {
  title: "Kontakt – Kontaktoni redaksinë e Koloseum",
  description: "Kontaktoni redaksinë e Koloseum për pyetje, sugjerime, bashkëpunime dhe informacione. Ne jemi të hapur për komunikim me lexuesit tanë.",
  alternates: { canonical: "/kontakt" },
};

export default function Contact() {
  return (
    <main className="min-h-screen bg-white px-6 py-12 text-neutral-900">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm underline">
          ← Kthehu në faqen kryesore
        </Link>

        <section className="mt-24 max-w-2xl">
          <p className="text-sm uppercase tracking-widest text-neutral-500">
            Na kontaktoni
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight">
            Kontakt
          </h1>

          <p className="mt-8 text-xl leading-relaxed text-neutral-700">
            Keni një pyetje, sugjerim apo ide për bashkëpunim?
            Do të ishim të kënaqur të dëgjonim nga ju.
          </p>

          <div className="mt-12 border-t border-neutral-200 pt-8">
            <p className="text-sm text-neutral-500">Email</p>
            <a
              href="mailto:koloseumofficial@gmail.com"
              className="mt-2 inline-block text-lg underline"
            >
              koloseumofficial@gmail.com
            </a>
          </div>

          <div className="mt-10">
            <Link href="/lajme" className="text-sm underline">
              Lexoni lajmet →
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
