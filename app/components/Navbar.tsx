
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const categories = [
  { name: "SHQIPËRI", href: "/shqiperi" },
  { name: "POLITIKË", href: "/politike" },
  { name: "AKTUALITET", href: "/aktualitet" },
  { name: "EKONOMI", href: "/ekonomi" },
  { name: "KOSOVË", href: "/kosove" },
  { name: "RAJONI", href: "/rajoni" },
  { name: "BOTË", href: "/bote" },
  { name: "SPORT", href: "/sport" },
  { name: "TEKNOLOGJI", href: "/teknologji" },
  { name: "SHKENCË", href: "/shkence" },
  { name: "SHËNDET", href: "/shendet" },
  { name: "KULTURË", href: "/kulture" },
  { name: "HISTORI", href: "/histori" },
  { name: "SHOWBIZ", href: "/showbiz" },
  { name: "TURIZËM", href: "/turizem" },
  { name: "EDUKIM", href: "/edukim" },
];

const mainLinks = [
  { name: "Artikuj", href: "/blog" },
  { name: "Rreth nesh", href: "/rreth-nesh" },
  { name: "Kontakt", href: "/kontakt" },
];

const primaryCategories = categories.slice(0, 8);
const moreCategories = categories.slice(8);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme === "dark";

    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        moreRef.current &&
        !moreRef.current.contains(event.target as Node)
      ) {
        setMoreOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMoreOpen(false);
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function toggleTheme() {
    const newTheme = !darkMode;

    setDarkMode(newTheme);
    document.documentElement.classList.toggle("dark", newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  }

  return (
    <>
      {/* MAIN HEADER */}
      <header className="sticky top-0 z-50 md:static">
        <div className="border-b border-[#b5df57] bg-[#c8f169]">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-6 md:py-5">
            <Link
              href="/"
              onClick={() => {
                setMenuOpen(false);
                setMoreOpen(false);
              }}
              className="text-xl font-extrabold tracking-tight text-black sm:text-2xl"
            >
              THE KNOWLEDGE.
            </Link>

            {/* DESKTOP MAIN LINKS */}
            <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
              {mainLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-black transition hover:opacity-60"
                >
                  {link.name}
                </Link>
              ))}

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Ndrysho temën"
                className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 text-lg text-neutral-900 transition hover:opacity-60"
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
                <svg
                  viewBox="0 0 24 24"
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  className="h-7 w-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="absolute left-0 top-full max-h-[calc(100vh-70px)] w-full overflow-y-auto border-t border-neutral-800 bg-neutral-950 shadow-xl md:hidden"
          >
            <nav className="px-5 py-5">
              <p className="mb-4 text-xs font-bold uppercase tracking-widest text-lime-400">
                Kategoritë
              </p>

              <div className="grid grid-cols-2 gap-x-4">
                {categories.map((category) => (
                  <Link
                    key={category.href}
                    href={category.href}
                    onClick={() => setMenuOpen(false)}
                    className="border-b border-neutral-800 py-4 text-xs font-bold tracking-wide text-white transition hover:text-lime-400"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>

              {/* MOBILE MAIN LINKS */}
              <div className="mt-6 border-t border-neutral-800 pt-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-lime-400">
                  Informacion
                </p>

                <div className="flex flex-col gap-4">
                  {mainLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-sm font-semibold text-white transition hover:text-lime-400"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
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

      {/* DESKTOP CATEGORY NAVIGATION */}
      <div className="sticky top-0 z-50 hidden border-b border-neutral-800 bg-neutral-950 md:block">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-6 py-4">
          {primaryCategories.map((category) => (
            <Link
              key={category.href}
              href={category.href}
              className="shrink-0 text-[11px] font-bold tracking-wide text-white transition hover:text-lime-400 lg:text-xs"
            >
              {category.name}
            </Link>
          ))}

          {/* MEGA MENU */}
          <div
            className="relative shrink-0"
            ref={moreRef}
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen(!moreOpen)}
              onFocus={() => setMoreOpen(true)}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              className="flex items-center gap-2 text-xs font-bold tracking-wide text-lime-400 transition hover:text-white"
            >
              MË SHUMË

              <svg
                viewBox="0 0 20 20"
                className={`h-4 w-4 transition-transform ${
                  moreOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m5 7 5 5 5-5" />
              </svg>
            </button>

            {moreOpen && (
              <div className="absolute right-0 top-full z-50 w-[min(720px,calc(100vw-32px))] pt-4">
                <div className="border-t-2 border-lime-400 bg-neutral-950 p-7 shadow-2xl">
                  <div className="grid grid-cols-4 gap-x-5 gap-y-2">
                    {moreCategories.map((category) => (
                      <Link
                        key={category.href}
                        href={category.href}
                        onClick={() => setMoreOpen(false)}
                        className="border-b border-neutral-800 py-4 text-xs font-bold tracking-wide text-white transition hover:text-lime-400"
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>
      </div>
    </>
  );
}
