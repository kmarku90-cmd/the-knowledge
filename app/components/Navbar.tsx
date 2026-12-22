
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const categories = [
  { name: "SHQIPËRI", href: "/shqiperi" },
  { name: "POLITIKË", href: "/politike" },
  { name: "EKONOMI", href: "/ekonomi" },
  { name: "TEKNOLOGJI", href: "/teknologji" },
  { name: "SHKENCË", href: "/shkence" },
  { name: "BOTË", href: "/bote" },
  { name: "KULTURË", href: "/kulture" },
];

const mainLinks = [
  { name: "Artikuj", href: "/blog" },
  { name: "Rreth nesh", href: "/rreth-nesh" },
  { name: "Kontakt", href: "/kontakt" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme === "dark";

    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  function toggleTheme() {
    const newTheme = !darkMode;

    setDarkMode(newTheme);
    document.documentElement.classList.toggle("dark", newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  }

  return (
    <header className="relative z-50">

      {/* MAIN NAVIGATION */}
      <div className="border-b border-[#b5df57] bg-[#c8f169]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-6 md:py-6">

          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="text-xl font-extrabold tracking-tight text-black sm:text-2xl"
          >
            THE KNOWLEDGE.
          </Link>

          {/* DESKTOP LINKS */}
          <nav className="hidden items-center gap-7 text-sm font-semibold md:flex">
            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-black transition hover:opacity-60"
              >
                {link.name}
              </Link>
            ))}

            {/* DESKTOP THEME TOGGLE */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Ndrysho temën"
              className="ml-2 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 text-lg text-neutral-900 transition hover:opacity-60"
            >
              {darkMode ? "☀" : "☾"}
            </button>
          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Mbyll menunë" : "Hap menunë"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center text-black md:hidden"
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* DESKTOP CATEGORY NAVIGATION */}
      <div className="hidden border-b border-neutral-800 bg-neutral-950 md:block">
        <nav className="mx-auto flex max-w-6xl items-center gap-8 px-6 py-4">
          {categories.map((category) => (
            <Link
              key={category.href}
              href={category.href}
              className="shrink-0 text-xs font-bold tracking-wider text-white transition hover:text-lime-400"
            >
              {category.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* MOBILE NAVIGATION PANEL */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="absolute left-0 top-full w-full border-t border-neutral-800 bg-neutral-950 shadow-xl md:hidden"
        >
          <nav className="px-6 py-5">

            <p className="mb-3 mt-2 text-xs font-bold uppercase tracking-widest text-lime-400">
              Kategoritë
            </p>

            <div className="flex flex-col">
              {categories.map((category) => (
                <Link
                  key={category.href}
                  href={category.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-neutral-800 py-4 text-sm font-bold tracking-wide text-white transition hover:text-lime-400"
                >
                  {category.name}
                </Link>
              ))}
            </div>

            {/* MOBILE THEME TOGGLE */}
            <div className="mt-6 border-t border-neutral-800 pt-5">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex w-full items-center justify-between text-sm font-semibold text-white"
              >
                <span>Pamja</span>
                <span className="flex items-center gap-3">
                  {darkMode ? "Dark mode" : "Light mode"}
                  {darkMode ? "☀" : "☾"}
                </span>
              </button>
            </div>

          </nav>
        </div>
      )}
    </header>
  );
}
