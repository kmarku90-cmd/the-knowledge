"use client";

import Link from "next/link";
import {useEffect, useId, useRef, useState, type ReactNode} from "react";

type NewsSliderProps = {
  heading: string;
  cta?: {href: string; label: string};
  label?: string;
  /** Shows two rows of three from the md breakpoint up. */
  twoRows?: boolean;
  /** One <li> per slide. */
  children: ReactNode;
};

const arrowClass =
  "grid h-10 w-10 place-items-center border border-black/20 text-lg transition-colors hover:border-lime-600 hover:text-lime-600 aria-disabled:cursor-default aria-disabled:opacity-30 aria-disabled:hover:border-black/20 aria-disabled:hover:text-current dark:border-white/30 dark:aria-disabled:hover:border-white/30";

export default function NewsSlider({
  heading,
  cta,
  label,
  twoRows = false,
  children,
}: NewsSliderProps) {
  const headingId = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    // The 2px tolerance absorbs fractional scroll positions on zoomed screens.
    const update = () => {
      setCanGoBack(list.scrollLeft > 2);
      setCanGoForward(
        list.scrollLeft + list.clientWidth < list.scrollWidth - 2,
      );
    };

    // Also fires once on observe, which sets the initial state.
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.addEventListener("scroll", update, {passive: true});

    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, []);

  function scroll(direction: 1 | -1) {
    const list = listRef.current;
    if (!list) return;

    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    list.scrollBy({left: direction * (list.clientWidth + gap)});
  }

  return (
    <section
      aria-labelledby={headingId}
      className="mx-auto max-w-[1400px] px-6 py-8 md:px-10"
    >
      <div className="mb-4 flex items-end justify-between gap-4 border-b border-black/10 pb-2 dark:border-white/20">
        <h2 id={headingId} className="text-2xl font-bold tracking-tight md:text-3xl">
          {heading}
        </h2>

        <div className="hidden shrink-0 items-center gap-5 sm:flex">
          {label && (
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              {label}
            </span>
          )}

          {cta && (
            <Link
              href={cta.href}
              className="text-sm font-bold transition-colors hover:text-lime-600"
            >
              {cta.label}
            </Link>
          )}

          {(canGoBack || canGoForward) && (
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Lajmet e mëparshme"
                aria-disabled={!canGoBack}
                onClick={() => scroll(-1)}
                className={arrowClass}
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                aria-label="Lajmet e tjera"
                aria-disabled={!canGoForward}
                onClick={() => scroll(1)}
                className={arrowClass}
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <ul
        ref={listRef}
        className={`relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] motion-safe:scroll-smooth md:gap-8 [&::-webkit-scrollbar]:hidden ${
          twoRows ? "md:grid md:auto-cols-[calc((100%-4rem)/3)]" : ""
        }`}
      >
        {children}
      </ul>

      {cta && (
        <Link
          href={cta.href}
          className="mt-8 inline-block text-sm font-bold sm:hidden"
        >
          {cta.label}
        </Link>
      )}
    </section>
  );
}
