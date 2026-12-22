
import Link from "next/link";

const categories = [
  { name: "SHQIPËRI", href: "/shqiperi" },
  { name: "POLITIKË", href: "/politike" },
  { name: "EKONOMI", href: "/ekonomi" },
  { name: "KOSOVË", href: "/kosove" },
  { name: "BOTË", href: "/bote" },
  { name: "AKTUALITET", href: "/aktualitet" },
  { name: "TEKNOLOGJI", href: "/teknologji" },
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-neutral-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-3">

        {/* BRANDING — FIRST COLUMN */}
        <div>
          <div className="mb-5">
            <img
              src="/Koloseum%20ikone.png"
              alt="Koloseum"
              className="h-32 w-auto object-contain"
            />
          </div>

          <h3 className="mb-6 text-2xl font-bold tracking-tight">
            KOLOSEUM<span className="text-lime-400">.</span>
          </h3>

          <p className="max-w-xs text-sm leading-7 text-neutral-400">
            Një platformë informacioni për lajmet, idetë dhe zhvillimet
            që formësojnë Shqipërinë dhe botën.
          </p>

          <p className="mt-6 text-xs font-bold tracking-widest text-lime-400">
            IDEAS. INSIGHTS. INFORMATION.
          </p>
        </div>

        {/* MAIN CATEGORIES — SECOND COLUMN */}
        <div>
          <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-lime-400">
            Kategoritë kryesore
          </h3>

          <div className="flex flex-col gap-4 text-sm text-neutral-400">
            {categories.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                className="hover:text-lime-400 transition-colors"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>

        {/* INFORMATION — THIRD COLUMN */}
        <div>
          <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-lime-400">
            Informacion
          </h3>

          <div className="flex flex-col gap-4 text-sm text-neutral-400">
            <Link href="/rreth-nesh" className="hover:text-lime-400 transition-colors">
              Rreth nesh
            </Link>

            <Link href="/kontakt" className="hover:text-lime-400 transition-colors">
              Kontakt
            </Link>

            <Link href="/privatesia" className="hover:text-lime-400 transition-colors">
              Politika e privatësisë
            </Link>

            <Link href="/lajmet" className="hover:text-lime-400 transition-colors">
              Të gjitha lajmet
            </Link>
          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-neutral-800">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
          <p className="text-xs text-neutral-500">
            © 2026 Koloseum. Të gjitha të drejtat e rezervuara.
          </p>

          <p className="text-xs font-medium text-neutral-500">
            Njohuri pa kufij.
          </p>
        </div>
      </div>
    </footer>
  );
}
