import Link from "next/link";

/** "Kreu / current page" trail for top-level pages. */
export default function Breadcrumbs({current}: {current: string}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="text-xs font-bold uppercase tracking-[0.2em] text-lime-700"
    >
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className="transition-colors hover:text-black dark:hover:text-white">
            KREU
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page">{current.toLocaleUpperCase("sq-AL")}</li>
      </ol>
    </nav>
  );
}
