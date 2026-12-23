"use client";

import { useAnimate, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import {
  type CSSProperties,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import type { BookConfig } from "@/data/books";
import { BookLeftPage, BookRightPage } from "./pages/BookPageContent";

export type BookPhase = "shelf" | "taking" | "open" | "returning";

export interface SlotMetrics {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface OpenBookProps {
  book: BookConfig;
  title: string;
  phase: Exclude<BookPhase, "shelf">;
  slotMetrics: SlotMetrics | null;
  instantOpen: boolean;
  onOpenComplete: () => void;
  onRequestClose: () => void;
  onReturnComplete: () => void;
}

function getViewportGeometry(
  slot: SlotMetrics | null,
  viewport: { vw: number; vh: number }
) {
  const { vw, vh } = viewport;
  const isMobile = vw < 768;

  const spreadW = Math.min(vw * 0.88, 900);
  const halfW = spreadW / 2;
  const spreadH = Math.min(vh * 0.78, 590);

  const slotCenterX = slot ? slot.left + slot.width / 2 : vw / 2;
  const slotCenterY = slot ? slot.top + slot.height / 2 : vh / 2;
  const slotX = slotCenterX - vw / 2;
  const slotY = slotCenterY - vh / 2;
  const slotScale = slot ? Math.max(0.25, slot.height / spreadH) : 0.7;
  // Exact Z compensation so the rotated spine sits at world z = 0 (1:1 pixel match with shelf slot)
  const initialZ = -(halfW * slotScale) / 2;
  const bookDepth = slot
    ? Math.max(44, slot.width / slotScale)
    : Math.max(64, bookDefaultSpine(halfW));
  // Open pages sit at local z = +bookDepth/2, so ending at -bookDepth/2 keeps open text crisp at z = 0
  const openZ = -bookDepth / 2;

  return {
    isMobile,
    spreadW,
    halfW,
    spreadH,
    slotX,
    slotY,
    slotScale,
    initialZ,
    openZ,
    bookDepth,
  };
}

function bookDefaultSpine(halfW: number) {
  return Math.round(halfW * 0.22);
}

export function OpenBook({
  book,
  title,
  phase,
  slotMetrics,
  instantOpen,
  onOpenComplete,
  onRequestClose,
  onReturnComplete,
}: OpenBookProps) {
  const tOpen = useTranslations("openBook");
  const prefersReducedMotion = useReducedMotion();
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const [viewport, setViewport] = useState(() => ({
    vw: typeof window !== "undefined" ? window.innerWidth : 1280,
    vh: typeof window !== "undefined" ? window.innerHeight : 800,
  }));

  useEffect(() => {
    function handleResize() {
      setViewport({ vw: window.innerWidth, vh: window.innerHeight });
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const geometry = useMemo(
    () => getViewportGeometry(slotMetrics, viewport),
    [slotMetrics, viewport]
  );

  // Lock background page scroll while the book modal is mounted
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Close on Escape and trap Tab focus within the open book dialog
  useEffect(() => {
    const FOCUSABLE_SELECTOR =
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    function handleKeyDown(event: KeyboardEvent) {
      if (phase !== "open") return;

      if (event.key === "Escape") {
        event.preventDefault();
        onRequestClose();
        return;
      }

      if (event.key === "Tab" && scope.current) {
        const focusables = Array.from(
          scope.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !scope.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !scope.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [phase, onRequestClose, scope]);

  // Move focus into the dialog once fully open
  useEffect(() => {
    if (phase === "open") {
      closeButtonRef.current?.focus();
    }
  }, [phase]);

  // Run taking / returning animations driven by `phase`
  useEffect(() => {
    let cancelled = false;
    const { isMobile, halfW, slotX, slotY, slotScale, initialZ, openZ } = geometry;
    const useSimpleFade = Boolean(prefersReducedMotion) || isMobile;

    async function runTaking() {
      if (useSimpleFade) {
        if (instantOpen) {
          await Promise.all([
            animate("[data-backdrop]", { opacity: 1 }, { duration: 0 }),
            animate("[data-simple-dialog]", { opacity: 1, y: 0 }, { duration: 0 }),
          ]);
        } else if (prefersReducedMotion) {
          // Pure opacity fade with zero movement when prefers-reduced-motion is active
          await Promise.all([
            animate("[data-backdrop]", { opacity: [0, 1] }, { duration: 0.22 }),
            animate("[data-simple-dialog]", { opacity: [0, 1], y: 0 }, { duration: 0.22 }),
          ]);
        } else {
          await Promise.all([
            animate("[data-backdrop]", { opacity: [0, 1] }, { duration: 0.36 }),
            animate(
              "[data-simple-dialog]",
              { opacity: [0, 1], y: [14, 0] },
              { duration: 0.38, ease: "easeOut" }
            ),
          ]);
        }
        if (!cancelled) onOpenComplete();
        return;
      }

      // Desktop 3D choreography
      if (instantOpen) {
        await Promise.all([
          animate("[data-backdrop]", { opacity: 1 }, { duration: 0 }),
          animate(
            "[data-book-assembly]",
            { x: halfW / 2, y: 0, z: openZ, scale: 1, rotateY: 0, rotateX: 0 },
            { duration: 0 }
          ),
          animate("[data-front-cover]", { rotateY: -180 }, { duration: 0 }),
          animate("[data-close-btn]", { opacity: 1 }, { duration: 0 }),
        ]);
        if (!cancelled) onOpenComplete();
        return;
      }

      // Initialize at exact measured shelf slot (1:1 size with shelf spine)
      await Promise.all([
        animate("[data-backdrop]", { opacity: 0 }, { duration: 0 }),
        animate("[data-close-btn]", { opacity: 0 }, { duration: 0 }),
        animate("[data-front-cover]", { rotateY: 0 }, { duration: 0 }),
        animate(
          "[data-book-assembly]",
          {
            x: slotX,
            y: slotY,
            z: initialZ,
            scale: slotScale,
            rotateY: 90,
            rotateX: 0,
            rotateZ: 0,
          },
          { duration: 0 }
        ),
      ]);
      if (cancelled) return;

      // One fluid, continuous human-hand arc: pull out -> turn toward viewer -> glide to center -> open cover seamlessly with overlap
      const travelEase = [0.22, 1, 0.36, 1] as const;
      const hingeEase = [0.16, 1, 0.3, 1] as const;

      await Promise.all([
        animate(
          "[data-backdrop]",
          { opacity: [0, 1] },
          { duration: 1.44, ease: "easeOut" }
        ),
        animate(
          "[data-book-assembly]",
          {
            x: [slotX, slotX * 0.76, halfW * 0.12, halfW / 2],
            y: [slotY, slotY - 18, -12, 0],
            z: [initialZ, initialZ + 28, openZ + 12, openZ],
            scale: [slotScale, slotScale, 0.96, 1],
            rotateY: [90, 58, 5, 0],
            rotateX: [0, 3, 1, 0],
            rotateZ: [0, -2, -0.6, 0],
          },
          {
            duration: 2.16,
            times: [0, 0.24, 0.62, 1],
            ease: travelEase,
          }
        ),
        animate(
          "[data-front-cover]",
          { rotateY: [0, -180] },
          {
            delay: 0.88,
            duration: 1.36,
            ease: hingeEase,
          }
        ),
        animate(
          "[data-close-btn]",
          { opacity: [0, 1] },
          { delay: 1.84, duration: 0.44, ease: "easeOut" }
        ),
      ]);
      if (!cancelled) onOpenComplete();
    }

    async function runReturning() {
      if (useSimpleFade) {
        await Promise.all([
          animate(
            "[data-backdrop]",
            { opacity: 0 },
            { duration: prefersReducedMotion ? 0.2 : 0.32 }
          ),
          animate(
            "[data-simple-dialog]",
            prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 },
            { duration: prefersReducedMotion ? 0.2 : 0.32, ease: "easeIn" }
          ),
        ]);
        if (!cancelled) onReturnComplete();
        return;
      }

      // Smooth overlapping reverse arc: close cover while lifting & turning back into slot
      const returnEase = [0.32, 0, 0.2, 1] as const;

      await Promise.all([
        animate("[data-close-btn]", { opacity: 0 }, { duration: 0.28 }),
        animate(
          "[data-front-cover]",
          { rotateY: [-180, 0] },
          { duration: 1.04, ease: [0.4, 0, 0.2, 1] }
        ),
        animate(
          "[data-book-assembly]",
          {
            x: [halfW / 2, halfW * 0.1, slotX * 0.8, slotX],
            y: [0, -12, slotY - 16, slotY],
            z: [openZ, openZ + 12, initialZ + 24, initialZ],
            scale: [1, 0.96, slotScale, slotScale],
            rotateY: [0, 8, 66, 90],
            rotateX: [0, 1.5, 2.5, 0],
            rotateZ: [0, 1, 1.8, 0],
          },
          {
            delay: 0.36,
            duration: 1.84,
            times: [0, 0.34, 0.76, 1],
            ease: returnEase,
          }
        ),
        animate(
          "[data-backdrop]",
          { opacity: 0 },
          { delay: 0.9, duration: 1.1, ease: "easeInOut" }
        ),
      ]);
      if (!cancelled) onReturnComplete();
    }

    if (phase === "taking") {
      void runTaking();
    } else if (phase === "returning") {
      void runReturning();
    }

    return () => {
      cancelled = true;
    };
  }, [
    phase,
    geometry,
    instantOpen,
    prefersReducedMotion,
    animate,
    onOpenComplete,
    onReturnComplete,
  ]);

  const useSimpleDialog = Boolean(prefersReducedMotion) || geometry.isMobile;

  const coverStyle: CSSProperties = {
    backgroundColor: book.color,
    backgroundImage: `linear-gradient(135deg, ${book.color} 0%, ${book.shadeColor} 100%)`,
    color: book.foilColor,
  };

  const halfDepth = geometry.bookDepth / 2;
  const pageBlockDepth = Math.max(12, geometry.bookDepth - 6);

  const spineFaceStyle: CSSProperties = {
    width: `${geometry.bookDepth}px`,
    backgroundColor: book.color,
    backgroundImage: `linear-gradient(90deg, ${book.shadeColor} 0%, ${book.color} 20%, rgba(255,245,225,0.12) 34%, ${book.color} 52%, ${book.shadeColor} 100%)`,
    color: book.foilColor,
    transform: "translateX(-50%) rotateY(-90deg)",
  };

  const pageEdgesHorizontalStyle: CSSProperties = {
    backgroundColor: "#e5d5b5",
    backgroundImage:
      "repeating-linear-gradient(0deg, rgba(42,30,23,0.14) 0px, rgba(42,30,23,0.14) 1px, transparent 1px, transparent 4px)",
  };

  const pageEdgesVerticalStyle: CSSProperties = {
    backgroundColor: "#e8d9ba",
    backgroundImage:
      "repeating-linear-gradient(90deg, rgba(42,30,23,0.14) 0px, rgba(42,30,23,0.14) 1px, transparent 1px, transparent 4px)",
  };

  return (
    <div
      ref={scope}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-40 flex items-center justify-center px-3 pt-16 pb-4 md:p-6"
    >
      {/* Dimmed backdrop — click outside to close */}
      <div
        data-backdrop=""
        onClick={() => {
          if (phase === "open") onRequestClose();
        }}
        className="absolute inset-0 bg-black/72 backdrop-blur-[2px]"
      />

      {useSimpleDialog ? (
        /* Stacked mobile view or reduced-motion fade spread */
        <div
          data-simple-dialog=""
          style={{ borderColor: book.color }}
          className="book-paper relative z-10 flex max-h-[calc(100dvh-5.5rem)] w-[min(94vw,840px)] flex-col overflow-hidden rounded-lg border-4 shadow-[0_28px_70px_rgba(0,0,0,0.85)] md:max-h-[84dvh]"
        >
          {/* Header bar with title & >=44px touch-friendly close button */}
          <div
            style={{ backgroundColor: book.color, color: book.foilColor }}
            className="flex shrink-0 items-center justify-between px-5 py-2.5 shadow-md"
          >
            <h2 id={titleId} className="font-display text-lg font-semibold tracking-wide">
              {title}
            </h2>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onRequestClose}
              aria-label={tOpen("closeLabel")}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-current/35 text-xl leading-none transition-colors hover:bg-black/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lamp-amber"
            >
              ×
            </button>
          </div>

          {/* Stacked on mobile, side-by-side on desktop reduced-motion */}
          <div className="grid flex-1 grid-cols-1 divide-y divide-ink/15 overflow-y-auto md:grid-cols-2 md:divide-x md:divide-y-0">
            <section aria-label={tOpen("leftPageLabel")} className="p-6 sm:p-8">
              <BookLeftPage bookId={book.id} titleId={`${titleId}-left`} />
            </section>
            <section aria-label={tOpen("rightPageLabel")} className="p-6 sm:p-8">
              <BookRightPage bookId={book.id} />
            </section>
          </div>
        </div>
      ) : (
        /* Desktop/Tablet 3D hinged two-page spread */
        <div
          style={{ perspective: "2200px" }}
          className="pointer-events-none relative z-10 flex items-center justify-center"
        >
          <div
            data-book-assembly=""
            style={{
              width: `${geometry.halfW}px`,
              height: `${geometry.spreadH}px`,
              transformStyle: "preserve-3d",
            }}
            className="pointer-events-auto relative will-change-transform"
          >
            {/* 3D Spine on the left edge (faces viewer when rotated 90deg) */}
            <div
              aria-hidden="true"
              style={spineFaceStyle}
              className="pointer-events-none absolute inset-y-0 left-0 flex flex-col items-center justify-between rounded-t-[4px] rounded-b-[2px] border-x border-t border-black/40 px-2 py-6 shadow-[inset_0_2px_4px_rgba(255,240,210,0.18)]"
            >
              <span className="font-display text-sm font-semibold tracking-[0.22em] opacity-85">
                {book.romanNumeral}
              </span>
              <span className="spine-title my-1 block max-h-[82%] overflow-hidden whitespace-nowrap font-display text-[18px] leading-none font-semibold tracking-[0.04em] text-ellipsis">
                {title}
              </span>
              <span
                style={{ backgroundColor: book.foilColor }}
                className="h-1.5 w-1.5 rotate-45 opacity-75"
              />
            </div>

            {/* Back hardcover board (at -halfDepth, flush with back edge of spine) */}
            <div
              aria-hidden="true"
              style={{
                ...coverStyle,
                transform: `translateZ(${-halfDepth}px) rotateY(180deg)`,
              }}
              className="pointer-events-none absolute inset-0 rounded-l-md border border-black/40 shadow-[0_30px_65px_rgba(0,0,0,0.75)]"
            />

            {/* Thick stacked page-block: right fore-edge */}
            <div
              aria-hidden="true"
              style={{
                ...pageEdgesVerticalStyle,
                width: `${pageBlockDepth}px`,
                transform: "translateX(50%) rotateY(90deg)",
              }}
              className="pointer-events-none absolute inset-y-2 right-1.5 shadow-[inset_0_0_12px_rgba(42,30,23,0.28)]"
            />

            {/* Thick stacked page-block: top edge */}
            <div
              aria-hidden="true"
              style={{
                ...pageEdgesHorizontalStyle,
                height: `${pageBlockDepth}px`,
                transform: "translateY(-50%) rotateX(90deg)",
              }}
              className="pointer-events-none absolute inset-x-1 top-1.5 right-2 shadow-[inset_0_0_12px_rgba(42,30,23,0.28)]"
            />

            {/* Thick stacked page-block: bottom edge */}
            <div
              aria-hidden="true"
              style={{
                ...pageEdgesHorizontalStyle,
                height: `${pageBlockDepth}px`,
                transform: "translateY(50%) rotateX(-90deg)",
              }}
              className="pointer-events-none absolute inset-x-1 right-2 bottom-1.5 shadow-[inset_0_0_12px_rgba(42,30,23,0.32)]"
            />

            {/* Right page surface sitting flush atop the page block (just behind front cover) */}
            <div
              style={{
                backgroundColor: book.shadeColor,
                transform: `translateZ(${halfDepth - 3}px)`,
              }}
              className="absolute inset-0 rounded-r-md p-2 pl-0 shadow-[0_30px_65px_rgba(0,0,0,0.55)]"
            >
              <section
                aria-label={tOpen("rightPageLabel")}
                className="book-paper relative flex h-full w-full flex-col overflow-y-auto rounded-r-[3px] p-8 pl-10 shadow-[inset_10px_0_20px_rgba(42,30,23,0.18),3px_0_0_#d8c7a6,6px_0_0_#c6b28d]"
              >
                {/* Gutter shadow on inner left edge */}
                <div
                  aria-hidden="true"
                  className="book-gutter-right pointer-events-none absolute inset-y-0 left-0 w-10"
                />

                {/* Close button in top-right of right page */}
                <button
                  ref={closeButtonRef}
                  data-close-btn=""
                  type="button"
                  onClick={onRequestClose}
                  aria-label={tOpen("closeLabel")}
                  className="absolute top-4 right-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-ink/25 bg-paper/90 text-xl leading-none text-ink transition-colors hover:bg-oak/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak"
                >
                  ×
                </button>

                <div className="relative z-10 flex-1">
                  <BookRightPage bookId={book.id} />
                </div>

                {/* Subtle classic book folio footer */}
                <footer
                  aria-hidden="true"
                  className="relative z-10 mt-4 flex items-center justify-end gap-2 border-t border-ink/10 pt-2 font-display text-xs text-ink/55"
                >
                  <span>{book.romanNumeral}</span>
                  <span>·</span>
                  <span>2</span>
                </footer>
              </section>
            </div>

            {/* Front cover Z-plane wrapper (keeps hinge permanently at +halfDepth while Motion animates rotateY) */}
            <div
              style={{
                transformStyle: "preserve-3d",
                transform: `translateZ(${halfDepth}px)`,
              }}
              className="pointer-events-none absolute inset-0"
            >
              {/* Hinged Front Cover (outer hardcover + inner left page) */}
              <div
                data-front-cover=""
                style={{
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                }}
                className="pointer-events-none absolute inset-0 will-change-transform"
              >
              {/* Outer Front Cover */}
              <div
                style={{
                  ...coverStyle,
                  backfaceVisibility: "hidden",
                }}
                className="absolute inset-0 flex flex-col items-center justify-between rounded-r-md border border-black/40 p-8 shadow-[0_24px_55px_rgba(0,0,0,0.75),inset_2px_0_8px_rgba(255,240,210,0.16)]"
              >
                <div
                  style={{ borderColor: book.foilColor }}
                  className="flex h-full w-full flex-col items-center justify-between rounded-[2px] border p-6 opacity-90"
                >
                  <span className="font-display text-sm tracking-[0.28em]">
                    {book.romanNumeral}
                  </span>
                  <span className="text-center font-display text-3xl font-semibold tracking-wide">
                    {title}
                  </span>
                  <span
                    style={{ backgroundColor: book.foilColor }}
                    className="h-2.5 w-2.5 rotate-45"
                  />
                </div>
              </div>

              {/* Inner Front Cover -> Left Page of the Spread */}
              <div
                style={{
                  backgroundColor: book.shadeColor,
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
                className="pointer-events-auto absolute inset-0 rounded-l-md p-2 pr-0 shadow-[0_30px_65px_rgba(0,0,0,0.75)]"
              >
                <section
                  aria-label={tOpen("leftPageLabel")}
                  className="book-paper relative flex h-full w-full flex-col overflow-y-auto rounded-l-[3px] p-8 pr-10 shadow-[inset_-10px_0_20px_rgba(42,30,23,0.18),-3px_0_0_#d8c7a6,-6px_0_0_#c6b28d]"
                >
                  {/* Gutter shadow on inner right edge */}
                  <div
                    aria-hidden="true"
                    className="book-gutter-left pointer-events-none absolute inset-y-0 right-0 w-10"
                  />

                  <div className="relative z-10 flex-1">
                    <BookLeftPage bookId={book.id} titleId={titleId} />
                  </div>

                  {/* Subtle classic book folio footer */}
                  <footer
                    aria-hidden="true"
                    className="relative z-10 mt-4 flex items-center justify-start gap-2 border-t border-ink/10 pt-2 font-display text-xs text-ink/55"
                  >
                    <span>1</span>
                    <span>·</span>
                    <span>{book.romanNumeral}</span>
                  </footer>
                </section>
              </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
