"use client";

import Link from "next/link";
import {
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type TransitionEvent,
} from "react";
import type {SanityArticle} from "../sanity/queries";

export type FeaturedArticleSlide = Pick<
  SanityArticle,
  | "_id"
  | "title"
  | "slug"
  | "categoryLabel"
  | "categorySlug"
  | "description"
  | "publishedAt"
  | "readingTime"
  | "imageUrl"
> & {
  formattedDate: string;
  relatedArticles: Array<
    Pick<SanityArticle, "_id" | "title" | "slug" | "categorySlug">
  >;
};

export default function FeaturedArticleCarousel({
  articles,
}: {
  articles: FeaturedArticleSlide[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);
  const dragPointerId = useRef<number | null>(null);
  const pendingIndex = useRef<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const suppressClickUntil = useRef(0);
  const article = articles[activeIndex] ?? articles[0];

  if (!article) return null;

  const previousArticle =
    articles[(activeIndex - 1 + articles.length) % articles.length];
  const nextArticle = articles[(activeIndex + 1) % articles.length];

  function moveTrack(offset: number) {
    const track = trackRef.current;
    if (!track) return;

    track.style.transition = "";
    track.style.transform = `translate3d(calc(-33.333333% + ${offset}px), 0, 0)`;
  }

  function handlePointerDown(event: PointerEvent<HTMLAnchorElement>) {
    const isSupportedPointer =
      event.pointerType === "touch" ||
      (event.pointerType === "mouse" && event.button === 0);

    if (
      pendingIndex.current !== null ||
      articles.length < 2 ||
      !event.isPrimary ||
      !isSupportedPointer
    ) {
      return;
    }

    dragStartX.current = event.clientX;
    dragPointerId.current = event.pointerId;
    trackRef.current?.style.setProperty("transition", "none");
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (
      dragPointerId.current !== event.pointerId ||
      dragStartX.current === null
    ) {
      return;
    }

    const width = event.currentTarget.clientWidth;
    const distance = event.clientX - dragStartX.current;
    const offset = Math.max(-width, Math.min(width, distance));
    const track = trackRef.current;

    if (track) {
      track.style.transform = `translate3d(calc(-33.333333% + ${offset}px), 0, 0)`;
    }
  }

  function handlePointerUp(event: PointerEvent<HTMLAnchorElement>) {
    if (dragPointerId.current !== event.pointerId) return;

    const startX = dragStartX.current;
    dragStartX.current = null;
    dragPointerId.current = null;
    if (startX === null) return;

    const distance = event.clientX - startX;
    const width = event.currentTarget.clientWidth;

    if (Math.abs(distance) < 40) {
      moveTrack(0);
      return;
    }

    event.preventDefault();
    suppressClickUntil.current = event.timeStamp + 500;
    const nextIndex =
      distance < 0
        ? (activeIndex + 1) % articles.length
        : (activeIndex - 1 + articles.length) % articles.length;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      pendingIndex.current = null;
      setActiveIndex(nextIndex);

      const track = trackRef.current;
      if (track) {
        track.style.transition = "none";
        track.style.transform = "translate3d(-33.333333%, 0, 0)";
      }
      return;
    }

    pendingIndex.current = nextIndex;
    moveTrack(distance < 0 ? -width : width);
  }

  function handlePointerCancel(event: PointerEvent<HTMLAnchorElement>) {
    if (dragPointerId.current !== event.pointerId) return;

    dragStartX.current = null;
    dragPointerId.current = null;
    moveTrack(0);
  }

  function handleTrackTransitionEnd(event: TransitionEvent<HTMLDivElement>) {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== "transform"
    ) {
      return;
    }

    const nextIndex = pendingIndex.current;
    pendingIndex.current = null;
    if (nextIndex !== null) setActiveIndex(nextIndex);

    const track = trackRef.current;
    if (track) {
      track.style.transition = "none";
      track.style.transform = "translate3d(-33.333333%, 0, 0)";
    }
  }

  function handleImageClickCapture(event: MouseEvent<HTMLAnchorElement>) {
    if (event.timeStamp >= suppressClickUntil.current) return;

    event.preventDefault();
    event.stopPropagation();
    suppressClickUntil.current = 0;
  }

  return (
    <section className="mx-auto grid max-w-[1400px] gap-2 px-6 pt-2 pb-8 md:grid-cols-2 md:gap-10 md:px-10 md:pt-3 md:pb-10">
      <div className="group relative min-h-[320px] overflow-hidden bg-gray-100 md:min-h-[440px]">
        <Link
          href={`/${article.categorySlug}/${article.slug}`}
          aria-label={`Hap lajmin: ${article.title}`}
          draggable={false}
          className={`absolute inset-0 overflow-hidden touch-pan-y ${
            articles.length > 1 ? "cursor-grab active:cursor-grabbing" : ""
          }`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onClickCapture={handleImageClickCapture}
        >
          <div
            ref={trackRef}
            className="flex h-full w-[300%] transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{transform: "translate3d(-33.333333%, 0, 0)"}}
            onTransitionEnd={handleTrackTransitionEnd}
          >
            {[previousArticle, article, nextArticle].map((slide, index) => (
              <div
                key={`${index}-${slide._id}`}
                aria-hidden="true"
                className="h-full w-1/3 flex-none bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: `url('${slide.imageUrl ?? ""}')`,
                }}
              />
            ))}
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </Link>

        {articles.length > 1 && (
          <nav
            aria-label="Zgjidh lajmin e veçuar"
            className="absolute bottom-1 left-1/2 z-10 flex -translate-x-1/2 items-center"
          >
            {articles.map((slide, index) => (
              <button
                key={slide._id}
                type="button"
                aria-label={`Shfaq lajmin ${index + 1}: ${slide.title}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => setActiveIndex(index)}
                className="grid h-6 w-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span
                  aria-hidden="true"
                  className={`block rounded-full transition-[width,height,background-color] ${
                    index === activeIndex
                      ? "h-3 w-3 bg-[#c8f169]"
                      : "h-2 w-2 bg-white/90"
                  }`}
                />
              </button>
            ))}
          </nav>
        )}
      </div>

      <div
        key={article._id}
        aria-live="polite"
        aria-atomic="true"
        className="flex flex-col justify-center md:justify-start"
      >
        <div className="mb-5 flex items-center gap-3">
          <span className="lime-section bg-[#c8f169] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider">
            {article.categoryLabel}
          </span>
          <span className="text-xs text-gray-500">
            {article.formattedDate} · {article.readingTime}
          </span>
        </div>

        <h1 className="max-w-xl text-[30px] font-bold leading-[1.12] tracking-tight md:text-[35px] lg:text-[35px]">
          <Link
            href={`/${article.categorySlug}/${article.slug}`}
            className="transition-colors hover:text-lime-700 dark:hover:text-lime-400"
          >
            {article.title}
          </Link>
        </h1>

        <p className="mt-6 hidden max-w-lg text-base leading-6 text-gray-600 md:block">
          {article.description}
        </p>

        {article.relatedArticles.length > 0 && (
          <div className="mt-6 hidden md:block">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.08em] text-gray-500">
              POSTIME TË NGJASHME
            </p>
            <ul className="space-y-3">
              {article.relatedArticles.map((relatedArticle) => (
                <li
                  key={relatedArticle._id}
                  className="relative pl-5 before:absolute before:left-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:bg-lime-600"
                >
                  <Link
                    href={`/${relatedArticle.categorySlug}/${relatedArticle.slug}`}
                    className="block max-w-lg text-base font-bold leading-6 transition-colors hover:text-lime-700 dark:hover:text-lime-400"
                  >
                    {relatedArticle.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
