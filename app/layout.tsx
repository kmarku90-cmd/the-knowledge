import Navbar from "./components/Navbar";
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Knowledge | Lajme dhe Informacion",
  description:
    "Lajmet dhe zhvillimet më të fundit nga Shqipëria dhe bota, në politikë, ekonomi, teknologji, shkencë dhe kulturë.",
};

const categories = [
  { name: "SHQIPËRI", href: "/shqiperi" },
  { name: "POLITIKË", href: "/politike" },
  { name: "EKONOMI", href: "/ekonomi" },
  { name: "TEKNOLOGJI", href: "/teknologji" },
  { name: "SHKENCË", href: "/shkence" },
  { name: "BOTË", href: "/bote" },
  { name: "KULTURË", href: "/kulture" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
 return (
  <html lang="sq">
    <body className="bg-white text-neutral-900 antialiased">

      {/* GLOBAL NAVIGATION */}
      <Navbar />

      {/* PAGE CONTENT */}
      <main>{children}</main>

        {/* FOOTER */}
        <footer className="mt-20 bg-neutral-950 text-white">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-3">

            <div>
              <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-lime-400">
                Kategoritë
              </h3>
              <div className="flex flex-col gap-4 text-sm text-neutral-400">
                {categories.map((category) => (
                  <Link
                    key={category.href}
                    href={category.href}
                    className="hover:text-lime-400"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-lime-400">
                Informacion
              </h3>
              <div className="flex flex-col gap-4 text-sm text-neutral-400">
                <Link href="/rreth-nesh" className="hover:text-lime-400">
                  Rreth nesh
                </Link>
                <Link href="/kontakt" className="hover:text-lime-400">
                  Kontakt
                </Link>
                <Link href="/privatesia" className="hover:text-lime-400">
                  Politika e privatësisë
                </Link>
                <Link href="/blog" className="hover:text-lime-400">
                  Të gjithë artikujt
                </Link>
              </div>
            </div>

            <div>
              <h3 className="mb-6 text-2xl font-bold tracking-tight">
                THE KNOWLEDGE<span className="text-lime-400">.</span>
              </h3>
              <p className="max-w-xs text-sm leading-7 text-neutral-400">
                Një platformë informacioni për lajmet, idetë dhe zhvillimet
                që formësojnë Shqipërinë dhe botën.
              </p>
              <p className="mt-6 text-xs font-bold tracking-widest text-lime-400">
                IDEAS. INSIGHTS. INFORMATION.
              </p>
            </div>

          </div>

          <div className="border-t border-neutral-800">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
              <p className="text-xs text-neutral-500">
                © 2026 The Knowledge. Të gjitha të drejtat e rezervuara.
              </p>
              <p className="text-xs font-medium text-neutral-500">
                Njohuri pa kufij.
              </p>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}
