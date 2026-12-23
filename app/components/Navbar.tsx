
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
  { name: "Lajmet", href: "/lajmet" },
  { name: "Rreth nesh", href: "/rreth-nesh" },
  { name: "Kontakt", href: "/kontakt" },
];

export default function Navbar() {
  const desktopNavRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

 useEffect(() => {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function applyTheme(isDark: boolean) {
    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }

  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    applyTheme(true);
  } else if (savedTheme === "light") {
    applyTheme(false);
  } else {
    applyTheme(mediaQuery.matches);
  }

  function handleSystemThemeChange(event: MediaQueryListEvent) {
    if (!localStorage.getItem("theme")) {
      applyTheme(event.matches);
    }
  }

  mediaQuery.addEventListener("change", handleSystemThemeChange);

  return () => {
    mediaQuery.removeEventListener("change", handleSystemThemeChange);
  };
}, []);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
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
        {/* LOGO, DESKTOP SEARCH AND MAIN LINKS */}
       <div className="border-b border-[#526d7b] bg-[#607D8B]">
          <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 md:gap-6 md:px-6 md:py-2">

            {/* LOGO */}
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="shrink-0 max-md:absolute max-md:left-1/2 max-md:-translate-x-1/2"
            >
              <img
                src="/Koloseum%20logo.png"
                alt="Koloseum"
                className="h-9 w-auto max-w-[145px] object-contain md:h-10 md:max-w-[170px]"
              />
            </Link>

            {/* DESKTOP SEARCH */}
            <form
              action="/search"
              method="GET"
              className="hidden min-w-0 max-w-sm flex-1 items-center gap-2 rounded-md border border-black/20 bg-white px-3 py-1.5 md:flex"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5 shrink-0 text-neutral-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>

              <input
                type="search"
                name="q"
                placeholder="Kërko lajme..."
                aria-label="Kërko lajme"
                className="min-w-0 flex-1 bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-500"
              />

              <button
                type="submit"
                className="shrink-0 rounded bg-neutral-950 px-4 py-1.5 text-xs font-bold text-white transition hover:bg-neutral-700"
              >
                KËRKO
              </button>
            </form>

            {/* DESKTOP MAIN LINKS */}
            <nav className="hidden shrink-0 items-center gap-4 text-sm font-semibold lg:flex">
              {mainLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white transition hover:opacity-70"
                >
                  {link.name}
                </Link>
              ))}

              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Ndrysho temën"
                className="ml-1 flex h-8 w-8 items-center justify-center rounded-full border border-white/70 text-lg text-white transition hover:opacity-60"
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
              className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-white transition hover:bg-white/10 md:hidden"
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

        {/* MOBILE CATEGORY SLIDER */}
        <div className="border-b border-neutral-800 bg-neutral-950 md:hidden">
          <nav
            aria-label="Kategoritë"
            className="flex items-center gap-6 overflow-x-auto whitespace-nowrap px-5 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {categories.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                onClick={() => setMenuOpen(false)}
                className="shrink-0 text-[11px] font-bold tracking-wide text-white transition hover:text-lime-400"
              >
                {category.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* MOBILE HAMBURGER PANEL */}
        {menuOpen && (
          <div
            id="mobile-navigation"
            className="absolute left-0 top-full max-h-[calc(100vh-110px)] w-full overflow-y-auto border-t border-neutral-200 bg-white text-neutral-950 shadow-xl dark:border-neutral-800 dark:bg-neutral-950 dark:text-white md:hidden"
          >
            <div className="px-5 py-5">

              {/* FULL-WIDTH SEARCH */}
              <form
                action="/search"
                method="GET"
                className="mb-6 flex w-full items-center gap-2 rounded-md border border-neutral-300 bg-neutral-50 p-2 dark:border-neutral-700 dark:bg-neutral-900"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0 text-neutral-500 dark:text-neutral-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>

                <input
                  type="search"
                  name="q"
                  placeholder="Kërko lajme..."
                  aria-label="Kërko lajme"
                  className="min-w-0 flex-1 bg-transparent py-2 text-sm text-neutral-900 outline-none placeholder:text-neutral-500 dark:text-white dark:placeholder:text-neutral-400"
                />

                <button
                  type="submit"
                  className="rounded bg-neutral-950 px-4 py-2 text-xs font-bold text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-300"
                >
                  KËRKO
                </button>
              </form>

              {/* MAIN LINKS */}
              <nav className="flex flex-col">
                {mainLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="border-b border-neutral-200 py-4 text-sm font-semibold text-neutral-900 transition hover:text-lime-600 dark:border-neutral-800 dark:text-white dark:hover:text-lime-400"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>

              {/* MOBILE THEME TOGGLE */}
              <div className="mt-5 border-t border-neutral-200 pt-5 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex w-full items-center justify-between text-sm font-semibold text-neutral-900 dark:text-white"
                >
                  <span>Pamja</span>
                  <span className="flex items-center gap-3">
                    {darkMode ? "Dark mode" : "Light mode"}
                    {darkMode ? "☀" : "☾"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* DESKTOP CATEGORY SLIDER */}
      <div className="sticky top-0 z-50 hidden border-b border-neutral-800 bg-neutral-950 md:block">
        <div className="relative mx-auto max-w-6xl">

          {/* LEFT ARROW */}
          <button
            type="button"
            onClick={() =>
              desktopNavRef.current?.scrollBy({
                left: -300,
                behavior: "smooth",
              })
            }
            aria-label="Kategoritë e mëparshme"
            className="absolute left-0 top-0 z-10 flex h-full w-10 items-center justify-center bg-neutral-950 text-white transition hover:text-lime-400"
          >
            <span className="text-2xl">‹</span>
          </button>

          {/* CATEGORY LINKS */}
          <nav
            ref={desktopNavRef}
            aria-label="Kategoritë"
           className="flex items-center gap-6 overflow-x-auto whitespace-nowrap px-12 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {categories.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                className="shrink-0 text-[11px] font-bold tracking-wide text-white transition hover:text-lime-400 lg:text-xs"
              >
                {category.name}
              </Link>
            ))}
          </nav>

          {/* RIGHT ARROW */}
          <button
            type="button"
            onClick={() =>
              desktopNavRef.current?.scrollBy({
                left: 300,
                behavior: "smooth",
              })
            }
            aria-label="Kategoritë e ardhshme"
            className="absolute right-0 top-0 z-10 flex h-full w-10 items-center justify-center bg-neutral-950 text-white transition hover:text-lime-400"
          >
            <span className="text-2xl">›</span>
          </button>
        </div>
      </div>
    </>
  );
}
