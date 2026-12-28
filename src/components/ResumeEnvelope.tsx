"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

const RESUME_PDF_PATH = "/resume.pdf";

type EnvelopeState = "closed" | "opening" | "open";

export function ResumeEnvelope() {
  const t = useTranslations("books.about.resume");
  const prefersReducedMotion = useReducedMotion();
  const modalTitleId = useId();
  const openTimerRef = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [state, setState] = useState<EnvelopeState>("closed");
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);

  // Check whether public/resume.pdf exists so we never show a broken 404 iframe
  useEffect(() => {
    let active = true;
    fetch(RESUME_PDF_PATH, { method: "HEAD" })
      .then((res) => {
        if (active) setPdfAvailable(res.ok);
      })
      .catch(() => {
        if (active) setPdfAvailable(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleOpen = useCallback(() => {
    if (state !== "closed") return;

    if (prefersReducedMotion) {
      setState("open");
      return;
    }

    setState("opening");
    openTimerRef.current = window.setTimeout(() => {
      setState("open");
    }, 620);
  }, [state, prefersReducedMotion]);

  const handleClose = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    setState("closed");
  }, []);

  // Capture Escape so it closes only the envelope PDF modal and leaves the book open
  useEffect(() => {
    if (state !== "open") return;

    closeBtnRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        handleClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [state, handleClose]);

  const isFlapOpen = state === "opening" || state === "open";

  return (
    <div className="relative flex h-full flex-col items-center justify-center">
      <div className="relative flex flex-1 flex-col items-center justify-center">
        {/* Tall vertical envelope tucked inside the book, opening horizontally on the right edge */}
        <motion.button
          type="button"
          onClick={handleOpen}
          aria-label={t("envelopeLabel")}
          whileHover={
            prefersReducedMotion
              ? undefined
              : { x: 4, y: -4, rotate: 0, scale: 1.02 }
          }
          whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
          transition={{ type: "spring", stiffness: 240, damping: 22 }}
          style={{ perspective: "1000px" }}
          className="group relative -my-20 h-110 w-56 -translate-y-6 rotate-[1.8deg] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oak sm:-my-24 sm:h-120 sm:w-64"
        >
          {/* Envelope back base */}
          <div className="absolute inset-0 z-0 rounded-sm border border-oak/45 bg-linear-to-r from-[#c4a46f] to-[#d8be8f] shadow-[0_18px_36px_rgba(24,14,8,0.45)]" />

          {/* Tucked CV paper sheet pulling horizontally out to the right when flap opens */}
          <motion.div
            aria-hidden="true"
            animate={{
              x: isFlapOpen ? 84 : -4,
              opacity: isFlapOpen ? 1 : 0.92,
            }}
            transition={
              prefersReducedMotion
                ? { duration: 0.15 }
                : {
                    duration: 0.48,
                    delay: isFlapOpen ? 0.16 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            className="absolute inset-y-5 right-3 left-5 z-10 rounded-xs border border-ink/15 bg-[#fbf5e6] px-5 py-6 shadow-md"
          >
            <div className="h-2 w-24 rounded-full bg-ink/35" />
            <div className="mt-2.5 h-1.5 w-36 rounded-full bg-ink/18" />
            <div className="mt-2 h-1 w-32 rounded-full bg-ink/15" />
            <div className="mt-6 h-1.5 w-full rounded-full bg-ink/12" />
            <div className="mt-2.5 h-1.5 w-5/6 rounded-full bg-ink/12" />
            <div className="mt-2.5 h-1.5 w-4/5 rounded-full bg-ink/12" />
            <div className="mt-6 h-1.5 w-3/4 rounded-full bg-ink/12" />
            <div className="mt-2.5 h-1.5 w-5/6 rounded-full bg-ink/12" />
          </motion.div>

          {/* Horizontal-opening pocket folds (top, bottom, and left pocket body) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 256 530"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          >
            {/* Top fold */}
            <polygon points="0,0 256,0 144,265" fill="#dfc79b" />
            {/* Bottom fold */}
            <polygon points="0,530 256,530 144,265" fill="#d7ba87" />
            {/* Left main pocket body */}
            <polygon points="0,0 156,265 0,530" fill="#e8d4ad" />
            {/* Subtle crease lines */}
            <polyline
              points="256,0 144,265 256,530"
              fill="none"
              stroke="rgba(42,30,23,0.14)"
              strokeWidth="1.2"
            />
            <polyline
              points="0,0 156,265 0,530"
              fill="none"
              stroke="rgba(42,30,23,0.18)"
              strokeWidth="1.2"
            />
          </svg>

          {/* Hinged triangular flap on the RIGHT edge (opens horizontally outward to the right) */}
          <motion.div
            aria-hidden="true"
            animate={{ rotateY: isFlapOpen ? 175 : 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.15 }
                : { duration: 0.48, ease: [0.32, 0, 0.2, 1] }
            }
            style={{
              transformOrigin: "right center",
              transformStyle: "preserve-3d",
              clipPath: "polygon(100% 0, 100% 100%, 0 50%)",
            }}
            className={`pointer-events-none absolute inset-y-0 right-0 w-[44%] border-r border-oak/40 bg-linear-to-l from-[#eedcb8] to-[#dec494] shadow-md ${
              isFlapOpen ? "z-1" : "z-30"
            }`}
          />

          {/* Embossed crimson wax seal at the tip of the right-edge flap */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: isFlapOpen ? 0 : 1,
              scale: isFlapOpen ? 0.75 : 1,
            }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute top-1/2 right-[44%] z-40 flex h-12 w-12 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#4d1518] bg-[radial-gradient(circle_at_35%_30%,#993439_0%,#6e2326_60%,#491417_100%)] shadow-[0_4px_10px_rgba(0,0,0,0.42),inset_0_1px_2px_rgba(255,220,200,0.28)]"
          >
            <span className="font-display text-base font-bold text-[#f0d58c] rotate-90">
              MP
            </span>
          </motion.div>
        </motion.button>
      </div>

      {/* Portaled PDF Resume Modal */}
      {typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
              {state === "open" ? (
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={modalTitleId}
                  className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-6"
                >
                  {/* Dimmed backdrop */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.24 }}
                    onClick={handleClose}
                    className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"
                  />

                  {/* Unfolded letter / PDF frame */}
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 24, scale: 0.96 }
                    }
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 1, y: 0, scale: 1 }
                    }
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 18, scale: 0.97 }
                    }
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="book-paper relative z-10 flex h-[min(88dvh,820px)] w-[min(94vw,860px)] flex-col overflow-hidden rounded-lg border-2 border-oak/55 shadow-[0_32px_80px_rgba(0,0,0,0.85)]"
                  >
                    {/* Top toolbar */}
                    <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-ink/15 bg-walnut px-4 py-3 text-paper sm:px-5">
                      <h2
                        id={modalTitleId}
                        className="font-display text-base font-semibold tracking-wide text-lamp-amber sm:text-lg"
                      >
                        {t("modalTitle")}
                      </h2>

                      <div className="flex items-center gap-2">
                        {pdfAvailable ? (
                          <>
                            <a
                              href={RESUME_PDF_PATH}
                              download="Matheus-Piovesan-CV.pdf"
                              className="rounded-sm bg-lamp-amber px-3 py-1.5 font-display text-xs font-semibold text-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lamp-amber"
                            >
                              {t("downloadPdf")}
                            </a>
                            <a
                              href={RESUME_PDF_PATH}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hidden rounded-sm border border-paper/30 px-3 py-1.5 font-display text-xs font-semibold text-paper transition-colors hover:bg-paper/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lamp-amber sm:inline-block"
                            >
                              {t("openNewTab")}
                            </a>
                          </>
                        ) : null}

                        <button
                          ref={closeBtnRef}
                          type="button"
                          onClick={handleClose}
                          aria-label={t("closeModal")}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-paper/30 text-xl leading-none text-paper transition-colors hover:bg-paper/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lamp-amber"
                        >
                          ×
                        </button>
                      </div>
                    </div>

                    {/* PDF content or graceful missing-file notice */}
                    <div className="relative flex-1 bg-[#d8cbb0]">
                      {pdfAvailable ? (
                        <iframe
                          src={`${RESUME_PDF_PATH}#view=FitH`}
                          title={t("pdfTitle")}
                          className="h-full w-full border-0"
                        />
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                          <div className="max-w-md rounded-md border border-dashed border-oak/50 bg-paper p-6 shadow-sm">
                            <p className="font-display text-lg font-semibold text-ink">
                              {t("missingPdfTitle")}
                            </p>
                            <p className="mt-2 text-sm leading-relaxed text-ink/80">
                              {t("missingPdfBody")}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </div>
  );
}
