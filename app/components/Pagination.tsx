import Link from "next/link";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  getHref: (page: number) => string;
};

/** First, last, and the pages around the current one; null marks a gap. */
function getVisiblePages(currentPage: number, totalPages: number) {
  const visible: (number | null)[] = [];
  let previous = 0;

  for (let page = 1; page <= totalPages; page++) {
    const isVisible =
      page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1;
    if (!isVisible) continue;

    if (page - previous === 2) visible.push(page - 1);
    else if (page - previous > 2) visible.push(null);
    visible.push(page);
    previous = page;
  }

  return visible;
}

const itemClass =
  "inline-flex h-11 min-w-11 items-center justify-center border px-3 text-sm font-medium";
const linkClass = `${itemClass} border-neutral-200 transition hover:border-neutral-500 dark:border-neutral-700`;

export default function Pagination({
  currentPage,
  totalPages,
  getHref,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Faqet e lajmeve"
      className="mt-4 flex flex-wrap items-center justify-center gap-2"
    >
      {currentPage > 1 && (
        <Link href={getHref(currentPage - 1)} rel="prev" aria-label="Faqja e mëparshme" className={linkClass}>
          ←
        </Link>
      )}

      {getVisiblePages(currentPage, totalPages).map((page, index) => {
        if (page === null) {
          return (
            <span key={`gap-${index}`} aria-hidden="true" className="px-1 text-neutral-400">
              …
            </span>
          );
        }

        return page === currentPage ? (
          <span
            key={page}
            aria-current="page"
            className={`${itemClass} border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]`}
          >
            {page}
          </span>
        ) : (
          <Link key={page} href={getHref(page)} aria-label={`Faqja ${page}`} className={linkClass}>
            {page}
          </Link>
        );
      })}

      {currentPage < totalPages && (
        <Link href={getHref(currentPage + 1)} rel="next" aria-label="Faqja tjetër" className={linkClass}>
          →
        </Link>
      )}
    </nav>
  );
}
