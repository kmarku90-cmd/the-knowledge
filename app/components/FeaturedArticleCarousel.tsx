"use client";

import Link from "next/link";
import {
  useEffect,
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

const SLIDE_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
const DRAG_INTENT_PX = 8;
const SWIPE_VELOCITY_THRESHOLD = 0.35;
const MIN_FLICK_DISTANCE_PX = 20;
const MIN_SWIPE_DISTANCE_PX = 40;
const SWIPE_DISTANCE_RATIO = 0.18;

type GestureState = {
  pointerId: number | null;
  startX: number;
  startY: number;
  lastX: number;
  lastTime: number;
  velocityX: number;
  axis: "none" | "x" | "y";
  offset: number;
};

type TextTransition = {
  outgoing: FeaturedArticleSlide;
  dir: 1 | -1;
  started: boolean;
};

function SlideDetails({
  article,
  isHeading,
}: {
  article: FeaturedArticleSlide;
  isHeading: boolean;
}) {
  const HeadingTag = isHeading ? "h1" : "p";

  return (
    <div className="flex flex-col justify-center md:justify-start">
      <div className="mb-4 flex items-center gap-3 md:mb-5">
        <span className="lime-section bg-[#c8f169] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider">
          {article.categoryLabel}
        </span>
        <span className="text-xs text-gray-500">
          {article.formattedDate} · {article.readingTime}
        </span>
      </div>

      <HeadingTag className="max-w-xl text-[30px] font-bold leading-[1.12] tracking-tight md:text-[35px] lg:text-[35px]">
        {isHeading ? (
          <Link
            href={`/${article.categorySlug}/${article.slug}`}
            className="transition-colors hover:text-lime-700 dark:hover:text-lime-400"
          >
            {article.title}
          </Link>
        ) : (
          <span>{article.title}</span>
        )}
      </HeadingTag>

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
                {isHeading ? (
                  <Link
                    href={`/${relatedArticle.categorySlug}/${relatedArticle.slug}`}
                    className="block max-w-lg text-base font-bold leading-6 transition-colors hover:text-lime-700 dark:hover:text-lime-400"
                  >
                    {relatedArticle.title}
                  </Link>
                ) : (
                  <span className="block max-w-lg text-base font-bold leading-6">
                    {relatedArticle.title}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function FeaturedArticleCarousel({
  articles,
}: {
  articles: FeaturedArticleSlide[];
}) {
  const count = articles.length;
  const hasMultiple = count > 1;
  const [activeIndex, setActiveIndex] = useState(0);
  const [textTransition, setTextTransition] = useState<TextTransition | null>(
    null,
  );

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const widthRef = useRef(0);
  const trackIndexRef = useRef(hasMultiple ? 1 : 0);
  const activeIndexRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const suppressClickUntilRef = useRef(0);
  const dragRafRef = useRef<number | null>(null);
  const textRaf1Ref = useRef<number | null>(null);
  const textRaf2Ref = useRef<number | null>(null);
  const textTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const trackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dotRafRef = useRef<number | null>(null);
  const gestureRef = useRef<GestureState>({
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    axis: "none",
    offset: 0,
  });

  const safeActiveIndex = count > 0 ? Math.min(activeIndex, count - 1) : 0;
  const article = articles[safeActiveIndex] ?? articles[0];

  function applyTransform(
    index: number,
    offsetPx: number,
    durationMs: number | null,
  ) {
    const track = trackRef.current;
    if (!track) return;

    const width = widthRef.current;
    if (durationMs === null) {
      track.style.transition = "none";
    } else {
      track.style.transition = `transform ${durationMs}ms ${SLIDE_EASING}`;
    }

    if (width > 0) {
      const x = Math.round(-index * width + offsetPx);
      track.style.transform = `translate3d(${x}px, 0, 0)`;
    } else if (offsetPx === 0) {
      track.style.transform = `translate3d(${-index * 100}%, 0, 0)`;
    } else {
      track.style.transform = `translate3d(calc(${-index * 100}% + ${Math.round(offsetPx)}px), 0, 0)`;
    }
  }

  function clearTimersAndRafs() {
    if (dragRafRef.current !== null) cancelAnimationFrame(dragRafRef.current);
    if (textRaf1Ref.current !== null) cancelAnimationFrame(textRaf1Ref.current);
    if (textRaf2Ref.current !== null) cancelAnimationFrame(textRaf2Ref.current);
    if (dotRafRef.current !== null) cancelAnimationFrame(dotRafRef.current);
    if (textTimerRef.current !== null) clearTimeout(textTimerRef.current);
    if (trackTimerRef.current !== null) clearTimeout(trackTimerRef.current);
    dragRafRef.current = null;
    textRaf1Ref.current = null;
    textRaf2Ref.current = null;
    dotRafRef.current = null;
    textTimerRef.current = null;
    trackTimerRef.current = null;
  }

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || count === 0) return;

    const measure = () => {
      widthRef.current = viewport.clientWidth;
      applyTransform(trackIndexRef.current, gestureRef.current.offset, null);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);

    return () => {
      observer.disconnect();
      clearTimersAndRafs();
    };
  }, [count]);

  if (!article) return null;

  const slides = hasMultiple
    ? [
        {key: `clone-start-${articles[count - 1]._id}`, data: articles[count - 1], isClone: true},
        ...articles.map((item) => ({key: `slide-${item._id}`, data: item, isClone: false})),
        {key: `clone-end-${articles[0]._id}`, data: articles[0], isClone: true},
      ]
    : [{key: `slide-${article._id}`, data: article, isClone: false}];

  function prefersReducedMotion() {
    return (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function normalizeIfOnClone() {
    if (!hasMultiple) return;

    if (trackIndexRef.current === 0) {
      trackIndexRef.current = count;
      applyTransform(count, 0, null);
    } else if (trackIndexRef.current === count + 1) {
      trackIndexRef.current = 1;
      applyTransform(1, 0, null);
    }
  }

  function finishTrackTransition() {
    if (trackTimerRef.current !== null) {
      clearTimeout(trackTimerRef.current);
      trackTimerRef.current = null;
    }

    isAnimatingRef.current = false;
    normalizeIfOnClone();
  }

  function triggerTextTransition(outgoingArticle: FeaturedArticleSlide, dir: 1 | -1) {
    if (textRaf1Ref.current !== null) cancelAnimationFrame(textRaf1Ref.current);
    if (textRaf2Ref.current !== null) cancelAnimationFrame(textRaf2Ref.current);
    if (textTimerRef.current !== null) clearTimeout(textTimerRef.current);

    setTextTransition({outgoing: outgoingArticle, dir, started: false});

    // Double rAF guarantees the browser paints the initial offset before transitioning.
    textRaf1Ref.current = requestAnimationFrame(() => {
      textRaf1Ref.current = null;
      textRaf2Ref.current = requestAnimationFrame(() => {
        textRaf2Ref.current = null;
        setTextTransition((prev) =>
          prev && prev.outgoing._id === outgoingArticle._id
            ? {...prev, started: true}
            : prev,
        );
      });
    });

    textTimerRef.current = setTimeout(() => {
      textTimerRef.current = null;
      setTextTransition(null);
    }, 360);
  }

  function goToSlide(
    targetTrackIndex: number,
    targetActiveIndex: number,
    dir: 1 | -1,
    durationMs: number,
  ) {
    const outgoingArticle = articles[activeIndexRef.current];
    const indexChanged = targetActiveIndex !== activeIndexRef.current;

    trackIndexRef.current = targetTrackIndex;
    activeIndexRef.current = targetActiveIndex;

    if (prefersReducedMotion()) {
      isAnimatingRef.current = false;
      const realTrackIndex = hasMultiple ? targetActiveIndex + 1 : 0;
      trackIndexRef.current = realTrackIndex;
      applyTransform(realTrackIndex, 0, null);
      if (indexChanged) {
        setTextTransition(null);
        setActiveIndex(targetActiveIndex);
      }
      return;
    }

    isAnimatingRef.current = true;
    applyTransform(targetTrackIndex, 0, durationMs);

    if (trackTimerRef.current !== null) clearTimeout(trackTimerRef.current);
    trackTimerRef.current = setTimeout(finishTrackTransition, durationMs + 120);

    if (indexChanged) {
      if (outgoingArticle) triggerTextTransition(outgoingArticle, dir);
      setActiveIndex(targetActiveIndex);
    }
  }

  function handleDotClick(targetActiveIndex: number) {
    if (!hasMultiple || targetActiveIndex === activeIndexRef.current) return;

    const dir: 1 | -1 = targetActiveIndex > activeIndexRef.current ? 1 : -1;
    const targetTrackIndex = targetActiveIndex + 1;

    if (trackIndexRef.current === 0 || trackIndexRef.current === count + 1) {
      normalizeIfOnClone();
      if (dotRafRef.current !== null) cancelAnimationFrame(dotRafRef.current);
      dotRafRef.current = requestAnimationFrame(() => {
        dotRafRef.current = null;
        goToSlide(targetTrackIndex, targetActiveIndex, dir, 320);
      });
      return;
    }

    goToSlide(targetTrackIndex, targetActiveIndex, dir, 320);
  }

  function handlePointerDown(event: PointerEvent<HTMLAnchorElement>) {
    const isSupportedPointer =
      event.pointerType === "touch" ||
      (event.pointerType === "mouse" && event.button === 0);

    if (!hasMultiple || !event.isPrimary || !isSupportedPointer) {
      return;
    }

    gestureRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      velocityX: 0,
      axis: "none",
      offset: 0,
    };
  }

  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    const gesture = gestureRef.current;
    if (gesture.pointerId !== event.pointerId) return;

    const dx = event.clientX - gesture.startX;
    const dy = event.clientY - gesture.startY;

    if (gesture.axis === "y") return;

    if (gesture.axis === "none") {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < DRAG_INTENT_PX) return;

      if (Math.abs(dy) > Math.abs(dx)) {
        gesture.axis = "y";
        return;
      }

      gesture.axis = "x";
      if (trackTimerRef.current !== null) {
        clearTimeout(trackTimerRef.current);
        trackTimerRef.current = null;
      }
      isAnimatingRef.current = false;
      normalizeIfOnClone();

      if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.setPointerCapture(event.pointerId);
      }
      widthRef.current = event.currentTarget.clientWidth;
    }

    const dt = event.timeStamp - gesture.lastTime;
    if (dt > 0) {
      const instantVelocity = (event.clientX - gesture.lastX) / dt;
      gesture.velocityX = gesture.velocityX * 0.6 + instantVelocity * 0.4;
      gesture.lastX = event.clientX;
      gesture.lastTime = event.timeStamp;
    }

    const width = widthRef.current || event.currentTarget.clientWidth;
    gesture.offset = Math.max(-width, Math.min(width, dx));

    if (dragRafRef.current === null) {
      dragRafRef.current = requestAnimationFrame(() => {
        dragRafRef.current = null;
        applyTransform(trackIndexRef.current, gestureRef.current.offset, null);
      });
    }
  }

  function handlePointerEnd(event: PointerEvent<HTMLAnchorElement>, cancelled: boolean) {
    const gesture = gestureRef.current;
    if (gesture.pointerId !== event.pointerId) return;

    if (dragRafRef.current !== null) {
      cancelAnimationFrame(dragRafRef.current);
      dragRafRef.current = null;
    }

    const wasHorizontal = gesture.axis === "x";
    const distance = gesture.offset;
    const velocityX = gesture.velocityX;
    const width = widthRef.current || event.currentTarget.clientWidth;

    gesture.pointerId = null;
    gesture.axis = "none";
    gesture.offset = 0;
    gesture.velocityX = 0;

    if (!wasHorizontal) return;

    if (Math.abs(distance) > 10) {
      suppressClickUntilRef.current = event.timeStamp + 450;
    }

    if (cancelled) {
      applyTransform(trackIndexRef.current, 0, 260);
      return;
    }

    const distanceThreshold = Math.max(
      MIN_SWIPE_DISTANCE_PX,
      width * SWIPE_DISTANCE_RATIO,
    );
    const isFlick =
      Math.abs(velocityX) >= SWIPE_VELOCITY_THRESHOLD &&
      Math.abs(distance) >= MIN_FLICK_DISTANCE_PX;
    const shouldAdvance = Math.abs(distance) >= distanceThreshold || isFlick;

    if (!shouldAdvance) {
      applyTransform(trackIndexRef.current, 0, 240);
      return;
    }

    const movingForward = isFlick ? velocityX < 0 : distance < 0;
    const dir: 1 | -1 = movingForward ? 1 : -1;
    const nextTrackIndex = Math.max(
      0,
      Math.min(count + 1, trackIndexRef.current + dir),
    );
    const nextActiveIndex = (activeIndexRef.current + dir + count) % count;

    const remainingPx = Math.max(0, width - Math.abs(distance));
    const durationMs = Math.round(
      Math.max(200, Math.min(340, (remainingPx / Math.max(width, 1)) * 320 + 60)),
    );

    goToSlide(nextTrackIndex, nextActiveIndex, dir, durationMs);
  }

  function handleTrackTransitionEnd(event: TransitionEvent<HTMLDivElement>) {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== "transform"
    ) {
      return;
    }

    if (!isAnimatingRef.current) return;
    finishTrackTransition();
  }

  function handleImageClickCapture(event: MouseEvent<HTMLAnchorElement>) {
    if (event.timeStamp >= suppressClickUntilRef.current) return;

    event.preventDefault();
    event.stopPropagation();
    suppressClickUntilRef.current = 0;
  }

  const isTransitioning = textTransition !== null;
  const activeTranslateClass =
    textTransition && !textTransition.started
      ? textTransition.dir === 1
        ? "opacity-0 translate-x-3"
        : "opacity-0 -translate-x-3"
      : "opacity-100 translate-x-0";
  const outgoingTranslateClass =
    textTransition && textTransition.started
      ? textTransition.dir === 1
        ? "opacity-0 -translate-x-3"
        : "opacity-0 translate-x-3"
      : "opacity-100 translate-x-0";

  return (
    <section className="mx-auto grid max-w-[1400px] gap-3 px-6 pt-2 pb-8 md:grid-cols-2 md:gap-10 md:px-10 md:pt-3 md:pb-10">
      <div
        ref={viewportRef}
        className="group relative min-h-[320px] overflow-hidden bg-gray-100 dark:bg-neutral-800 md:min-h-[440px]"
      >
        <Link
          href={`/${article.categorySlug}/${article.slug}`}
          aria-label={`Hap lajmin: ${article.title}`}
          draggable={false}
          className={`absolute inset-0 select-none overflow-hidden touch-pan-y ${
            hasMultiple ? "cursor-grab active:cursor-grabbing" : ""
          }`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={(event) => handlePointerEnd(event, false)}
          onPointerCancel={(event) => handlePointerEnd(event, true)}
          onClickCapture={handleImageClickCapture}
        >
          <div
            ref={trackRef}
            className="flex h-full w-full will-change-transform motion-reduce:transition-none"
            style={{
              transform: hasMultiple
                ? "translate3d(-100%, 0, 0)"
                : "translate3d(0, 0, 0)",
            }}
            onTransitionEnd={handleTrackTransitionEnd}
          >
            {slides.map((slide, index) => {
              const currentTrackIndex = hasMultiple ? safeActiveIndex + 1 : 0;
              const isNear =
                slide.isClone || Math.abs(index - currentTrackIndex) <= 2;

              return (
                <div
                  key={slide.key}
                  aria-hidden="true"
                  className="h-full w-full flex-none overflow-hidden"
                >
                  {slide.data.imageUrl ? (
                    <img
                      src={slide.data.imageUrl}
                      alt=""
                      draggable={false}
                      decoding="async"
                      loading={isNear ? "eager" : "lazy"}
                      fetchPriority={index === currentTrackIndex ? "high" : "auto"}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full bg-gray-100 dark:bg-neutral-800" />
                  )}
                </div>
              );
            })}
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </Link>

        {hasMultiple && (
          <nav
            aria-label="Zgjidh lajmin e veçuar"
            className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 items-center"
          >
            {articles.map((slide, index) => (
              <button
                key={slide._id}
                type="button"
                aria-label={`Shfaq lajmin ${index + 1}: ${slide.title}`}
                aria-current={index === safeActiveIndex ? "true" : undefined}
                onClick={() => handleDotClick(index)}
                className="grid h-6 w-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span
                  aria-hidden="true"
                  className={`block rounded-full transition-[width,height,background-color] duration-200 ${
                    index === safeActiveIndex
                      ? "h-3 w-3 bg-[#c8f169]"
                      : "h-2 w-2 bg-white/90"
                  }`}
                />
              </button>
            ))}
          </nav>
        )}
      </div>

      <div className="relative grid min-h-[140px] md:min-h-0">
        {textTransition && (
          <div
            aria-hidden="true"
            className={`pointer-events-none col-start-1 row-start-1 will-change-[opacity,transform] motion-reduce:hidden ${
              textTransition.started
                ? "transition-[opacity,transform] duration-300 ease-out"
                : ""
            } ${outgoingTranslateClass}`}
          >
            <SlideDetails article={textTransition.outgoing} isHeading={false} />
          </div>
        )}

        <div
          aria-live="polite"
          aria-atomic="true"
          className={`col-start-1 row-start-1 will-change-[opacity,transform] motion-reduce:transition-none ${
            isTransitioning && textTransition.started
              ? "transition-[opacity,transform] duration-300 ease-out"
              : ""
          } ${activeTranslateClass}`}
        >
          <SlideDetails article={article} isHeading />
        </div>
      </div>
    </section>
  );
}
