
import Link from "next/link";

const categories = [
  { name: "SHQIPËRI", href: "/shqiperi" },
  { name: "POLITIKË", href: "/politike" },
  { name: "EKONOMI", href: "/ekonomi" },
  { name: "KOSOVË", href: "/kosove" },
  { name: "BOTË", href: "/bote" },
  { name: "AKTUALITET", href: "/aktualitet" },
  { name: "RAJONI", href: "/rajoni" },
  { name: "SPORT", href: "/sport" },
];

const otherCategories = [
  { name: "TEKNOLOGJI", href: "/teknologji" },
  { name: "SHKENCË", href: "/shkence" },
  { name: "SHËNDET", href: "/shendet" },
  { name: "KULTURË", href: "/kulture" },
  { name: "HISTORI", href: "/histori" },
  { name: "SHOWBIZ", href: "/showbiz" },
  { name: "TURIZËM", href: "/turizem" },
  { name: "EDUKIM", href: "/edukim" },
];

export default function Footer() {
  return (
    <footer className="mt-12 bg-[#607D8B] text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr] lg:gap-x-6 xl:grid-cols-[1.5fr_1fr_1fr_1fr] xl:gap-x-12">

        {/* BRANDING — FIRST COLUMN */}
        <div>
          <div className="mb-5">
            <img
              src="/koloseum-ikone.webp"
              alt="Koloseum"
              width={256}
              height={256}
              loading="lazy"
              className="h-32 w-auto object-contain"
            />
          </div>

          <h3 className="mb-6 text-2xl font-bold tracking-tight">
            KOLOSEUM<span className="text-lime-400">.</span>
          </h3>

          <p className="max-w-xs text-sm leading-7 text-white">
            Një portal informativ që sjell lajmet, zhvillimet dhe
            këndvështrimet që kanë rëndësi në Shqipëri, rajon dhe botë.
          </p>

          <p
            className="mt-6 text-xs font-bold tracking-widest text-[#c8f169]"
            style={{ color: "var(--accent)" }}
          >
            LAJME. INFORMACION. BESUESHMËRI.
          </p>
        </div>

        {/* MAIN CATEGORIES — SECOND COLUMN */}
        <div>
          <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
            Kategori kryesore
          </h3>

          <div className="flex flex-col gap-2.5 text-sm text-white">
            {categories.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                className="transition hover:opacity-70"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>

        {/* OTHER CATEGORIES — THIRD COLUMN */}
        <div>
          <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
            Kategori të tjera
          </h3>

          <div className="flex flex-col gap-2.5 text-sm text-white">
            {otherCategories.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                className="transition hover:opacity-70"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>

        {/* INFORMATION — FOURTH COLUMN */}
        <div>
          <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
            Informacion
          </h3>

          <div className="flex flex-col gap-2.5 text-sm text-white">
            <Link href="/rreth-nesh" className="transition hover:opacity-70">
              Rreth nesh
            </Link>

            <Link href="/redaksia" className="transition hover:opacity-70">
              Redaksia
            </Link>

            <Link href="/politika-editoriale" className="transition hover:opacity-70">
              Politika editoriale
            </Link>

            <Link href="/kontakt" className="transition hover:opacity-70">
              Kontakt
            </Link>

            <Link href="/privatesia" className="transition hover:opacity-70">
              Politika e privatësisë
            </Link>

            <Link href="/termat-dhe-kushtet" className="transition hover:opacity-70">
              Termat dhe kushtet
            </Link>

            <Link href="/lajme" className="transition hover:opacity-70">
              Të gjitha lajmet
            </Link>
          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-neutral-800 bg-neutral-950">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
          <p className="text-xs text-white">
            © 2027 Koloseum. Të gjitha të drejtat e rezervuara.
          </p>

          <p className="text-xs font-medium text-neutral-500">
            Informim i besueshëm, çdo ditë.
          </p>
        </div>
      </div>
    </footer>
  );
}
