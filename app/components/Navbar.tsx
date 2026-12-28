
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
  { name: "Lajme", href: "/lajme" },
  { name: "Rreth nesh", href: "/rreth-nesh" },
  { name: "Kontakt", href: "/kontakt" },
];

function ThemeToggle({
  darkMode,
  onToggle,
  mobile = false,
}: {
  darkMode: boolean;
  onToggle: () => void;
  mobile?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={darkMode}
      aria-label={darkMode ? "Kaloni në pamjen e ndritshme" : "Kaloni në pamjen e errët"}
      onClick={onToggle}
      className={
        mobile
          ? "relative h-8 w-14 shrink-0 rounded-full bg-neutral-200/90 p-1 shadow-inner transition-colors duration-300 dark:bg-neutral-700"
          : "relative h-8 w-14 shrink-0 rounded-full border border-white/20 bg-white/20 p-1 shadow-inner backdrop-blur-md transition-colors duration-300 hover:bg-white/30"
      }
    >
      <span
        className={`absolute left-1 top-1 flex h-6 w-6 items-center justify-center rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.28)] transition-all duration-300 ease-out ${
          darkMode ? "bg-neutral-800 text-white" : "bg-white text-neutral-800"
        } ${
          darkMode ? "translate-x-6" : "translate-x-0"
        }`}
      >
        {darkMode ? (
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="3.5" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        )}
      </span>
    </button>
  );
}

export default function Navbar() {
  const desktopNavRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

 useEffect(() => {
  function applyTheme(isDark: boolean) {
    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }

  const savedTheme = localStorage.getItem("theme");
  applyTheme(savedTheme === "dark");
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
      <header className="sticky top-0 z-50">
        {/* LOGO, DESKTOP SEARCH AND MAIN LINKS */}
       <div className="border-b border-[#526d7b] bg-[#607D8B]">
          <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 md:gap-6 md:px-6 md:py-2">

            {/* MOBILE THEME TOGGLE */}
            <div className="md:hidden">
              <ThemeToggle darkMode={darkMode} onToggle={toggleTheme} mobile />
            </div>

            {/* LOGO */}
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="shrink-0 max-md:absolute max-md:left-1/2 max-md:-translate-x-1/2"
            >
              <img
                src={darkMode ? "/koloseum-black.webp" : "/koloseum-white.webp"}
                alt="Koloseum"
                width={340}
                height={101}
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
                  className={`transition hover:opacity-70 ${
                    darkMode ? "text-black" : "text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <ThemeToggle darkMode={darkMode} onToggle={toggleTheme} />
            </nav>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Mbyll menunë" : "Hap menunë"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className={`ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-md transition hover:bg-white/10 md:hidden ${
                darkMode ? "text-black" : "text-white"
              }`}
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
        <div className="category-navigation border-b border-neutral-800 bg-neutral-950 md:hidden">
          <nav
            aria-label="Kategoritë"
            className="flex items-center gap-6 overflow-x-auto whitespace-nowrap px-5 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {categories.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                onClick={() => setMenuOpen(false)}
                className="shrink-0 text-[11px] font-bold tracking-wide text-white transition hover:opacity-70"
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
            className="absolute left-0 top-full max-h-[calc(100vh-110px)] w-full overflow-y-auto border-t border-neutral-200 bg-white text-neutral-950 shadow-xl dark:border-neutral-800 dark:bg-black dark:text-white md:hidden"
          >
            <div className="px-5 py-5">

              {/* FULL-WIDTH SEARCH */}
              <form
                action="/search"
                method="GET"
                className="mb-6 flex w-full items-center gap-2 rounded-md border border-neutral-300 bg-neutral-50 p-2 dark:border-neutral-700 dark:bg-black"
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
                  className="rounded bg-neutral-950 px-4 py-2 text-xs font-bold text-white transition hover:bg-neutral-700 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-700"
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
                <Link
                  href="/privatesia"
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-neutral-200 py-4 text-sm font-semibold text-neutral-900 transition hover:text-lime-600 dark:border-neutral-800 dark:text-white dark:hover:text-lime-400"
                >
                  Politika e privatësisë
                </Link>
              </nav>

              {/* MOBILE THEME TOGGLE */}
              <div className="mt-5 border-t border-neutral-200 pt-5 dark:border-neutral-800">
                <div className="flex w-full items-center justify-between text-sm font-semibold text-neutral-900 dark:text-white">
                  <span>Pamja</span>
                  <ThemeToggle darkMode={darkMode} onToggle={toggleTheme} mobile />
                </div>
              </div>
            </div>
          </div>
        )}

      {/* DESKTOP CATEGORY SLIDER */}
      <div className="category-navigation hidden border-b border-neutral-800 bg-neutral-950 md:block">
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
            className="absolute left-0 top-0 z-10 flex h-full w-10 items-center justify-center bg-neutral-950 text-white transition hover:opacity-70"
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
                className="shrink-0 text-[11px] font-bold tracking-wide text-white transition hover:opacity-70 lg:text-xs"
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
            className="absolute right-0 top-0 z-10 flex h-full w-10 items-center justify-center bg-neutral-950 text-white transition hover:opacity-70"
          >
            <span className="text-2xl">›</span>
          </button>
        </div>
      </div>
      </header>
    </>
  );
}
