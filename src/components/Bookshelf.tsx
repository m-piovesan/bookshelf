"use client";

import { BOOKS, type BookConfig, type BookId, getBookById } from "@/data/books";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { Book } from "./Book";
import { type BookPhase, OpenBook, type SlotMetrics } from "./OpenBook";
import { Bookend, LibraryLamp, PottedPlant } from "./ShelfProps";

function ShelfPlank() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative z-20 w-full">
      {/* Top highlight lip catching overhead lamp light */}
      <div className="h-1.5 w-full bg-gradient-to-b from-[#b47c4c] to-[#8a5a34]" />
      {/* Front plank thickness */}
      <div className="wood-plank h-5 w-full shadow-[0_12px_22px_rgba(0,0,0,0.72),inset_0_-2px_4px_rgba(0,0,0,0.5)] sm:h-6" />
    </div>
  );
}

function syncBookQueryParam(bookId: BookId | null) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  if (bookId) {
    url.searchParams.set("book", bookId);
  } else {
    url.searchParams.delete("book");
  }
  window.history.replaceState(window.history.state, "", url.toString());
}

function measureElement(el: HTMLElement | null): SlotMetrics | null {
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  };
}

export function Bookshelf() {
  const tShelf = useTranslations("shelf");
  const tBooks = useTranslations("books");
  const tOpen = useTranslations("openBook");

  const [activeBook, setActiveBook] = useState<BookConfig | null>(null);
  const [phase, setPhase] = useState<BookPhase>("shelf");
  const [instantOpen, setInstantOpen] = useState<boolean>(false);
  const [slotMetrics, setSlotMetrics] = useState<SlotMetrics | null>(null);
  const [announcement, setAnnouncement] = useState<string>("");

  const slotRefs = useRef<Map<BookId, HTMLDivElement>>(new Map());
  const buttonRefs = useRef<Map<BookId, HTMLButtonElement>>(new Map());
  const lastOpenedIdRef = useRef<BookId | null>(null);

  const registerSlotRef = useCallback(
    (id: BookId) => (el: HTMLDivElement | null) => {
      if (el) {
        slotRefs.current.set(id, el);
      } else {
        slotRefs.current.delete(id);
      }
    },
    []
  );

  const registerButtonRef = useCallback(
    (id: BookId) => (el: HTMLButtonElement | null) => {
      if (el) {
        buttonRefs.current.set(id, el);
      } else {
        buttonRefs.current.delete(id);
      }
    },
    []
  );

  // Restore open book once on mount when arriving with ?book=<id> (e.g. after switching locale)
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("book");
    if (!param) return;
    const matched = getBookById(param);
    if (!matched) return;

    const measured = measureElement(slotRefs.current.get(matched.id) ?? null);
    lastOpenedIdRef.current = matched.id;
    setSlotMetrics(measured);
    setInstantOpen(true);
    setActiveBook(matched);
    setPhase("taking");
  }, []);

  const handleSelectBook = useCallback(
    (book: BookConfig) => {
      // Only one book can be out at a time; ignore clicks during transitions
      if (phase !== "shelf") return;

      const measured = measureElement(slotRefs.current.get(book.id) ?? null);
      lastOpenedIdRef.current = book.id;
      setSlotMetrics(measured);
      setInstantOpen(false);
      setActiveBook(book);
      setPhase("taking");
      syncBookQueryParam(book.id);
    },
    [phase]
  );

  const handleOpenComplete = useCallback(() => {
    setPhase("open");
    if (activeBook) {
      setAnnouncement(
        tOpen("openedAnnouncement", { title: tBooks(`${activeBook.id}.title`) })
      );
    }
  }, [activeBook, tBooks, tOpen]);

  const handleRequestClose = useCallback(() => {
    if (phase !== "open" || !activeBook) return;

    // Re-measure slot so return always lands cleanly even after resize or locale switch
    const freshMetrics = measureElement(slotRefs.current.get(activeBook.id) ?? null);
    if (freshMetrics) {
      setSlotMetrics(freshMetrics);
    }
    setInstantOpen(false);
    setPhase("returning");
  }, [phase, activeBook]);

  const handleReturnComplete = useCallback(() => {
    const returnFocusId = lastOpenedIdRef.current;
    setPhase("shelf");
    setActiveBook(null);
    setSlotMetrics(null);
    setAnnouncement(tOpen("closedAnnouncement"));
    syncBookQueryParam(null);

    if (returnFocusId) {
      requestAnimationFrame(() => {
        buttonRefs.current.get(returnFocusId)?.focus();
      });
    }
  }, [tOpen]);

  const isShelfLocked = phase !== "shelf";

  return (
    <main className="relative flex min-h-dvh w-full items-center justify-center overflow-x-hidden bg-[radial-gradient(ellipse_85%_60%_at_50%_0%,#3b2418_0%,#25150d_52%,#160c07_100%)] px-3 py-14 sm:px-6 sm:py-5 md:h-dvh md:overflow-hidden">
      {/* Subtle warm ambient overhead glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_55%_100%_at_50%_0%,rgba(227,168,87,0.18)_0%,transparent_75%)]"
      />

      <div role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>

      <section
        aria-label={tShelf("regionLabel")}
        aria-hidden={phase !== "shelf" || undefined}
        inert={phase !== "shelf" || undefined}
        className="relative z-10 flex h-[min(88dvh,740px)] w-[min(94vw,1060px)] flex-col sm:h-[min(90dvh,800px)] sm:w-[min(90vw,1060px)]"
      >
        {/* Top cornice molding */}
        <div
          aria-hidden="true"
          className="wood-plank mx-[-6px] h-4 rounded-t-md border-t border-lamp-amber/25 shadow-[0_6px_14px_rgba(0,0,0,0.65)] sm:mx-[-10px] sm:h-5"
        />

        {/* Wooden bookcase body */}
        <div className="wood-walnut relative flex flex-1 flex-col rounded-b-md border-x-[12px] border-b-[14px] border-[#331e13] shadow-[0_28px_60px_rgba(0,0,0,0.82),inset_0_0_24px_rgba(0,0,0,0.65)] sm:border-x-[18px] sm:border-b-[18px]">
          {/* Upper decorative shelf */}
          <div className="wood-recess relative flex h-[22%] min-h-[104px] w-full items-end justify-between px-4 pb-0 shadow-[inset_0_16px_28px_rgba(0,0,0,0.75)] sm:px-10">
            <PottedPlant />

            {/* Subtle brass library nameplate */}
            <div
              aria-hidden="true"
              className="pointer-events-none mb-4 hidden rounded-sm border border-lamp-amber/40 bg-gradient-to-b from-[#49311a] to-[#2d1c0f] px-4 py-1.5 shadow-[0_4px_10px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,224,170,0.2)] md:block"
            >
              <span className="font-display text-xs tracking-[0.22em] text-lamp-amber/95 uppercase">
                {tShelf("ownerPlate")}
              </span>
            </div>

            <LibraryLamp />
          </div>

          <ShelfPlank />

          {/* Main hero shelf with the five big interactive books */}
          <div className="wood-recess relative flex flex-1 flex-col justify-end shadow-[inset_0_18px_32px_rgba(0,0,0,0.8)]">
            {/* Soft warm pool of light falling onto the books */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-[radial-gradient(ellipse_70%_100%_at_50%_0%,rgba(227,168,87,0.14)_0%,transparent_75%)]"
            />

            {/* Book row with shared 3D perspective */}
            <div
              style={{ perspective: "1200px" }}
              className="relative z-10 flex h-[92%] w-full items-end justify-center gap-1.5 px-2 pb-0 sm:gap-3 sm:px-6"
            >
              <Bookend side="left" />

              {BOOKS.map((book) => {
                const title = tBooks(`${book.id}.title`);
                return (
                  <Book
                    key={book.id}
                    book={book}
                    title={title}
                    accessibleLabel={tShelf("openBookLabel", { title })}
                    isTaken={activeBook?.id === book.id && phase !== "shelf"}
                    isInteractionLocked={isShelfLocked}
                    slotRef={registerSlotRef(book.id)}
                    buttonRef={registerButtonRef(book.id)}
                    onSelect={handleSelectBook}
                  />
                );
              })}

              <Bookend side="right" />
            </div>
          </div>

          <ShelfPlank />

          <div className="wood-walnut flex h-11 shrink-0 items-center justify-center px-4 shadow-[inset_0_6px_12px_rgba(0,0,0,0.5)] sm:h-12">
          </div>
        </div>
      </section>

      {activeBook && phase !== "shelf" ? (
        <OpenBook
          book={activeBook}
          title={tBooks(`${activeBook.id}.title`)}
          phase={phase}
          slotMetrics={slotMetrics}
          instantOpen={instantOpen}
          onOpenComplete={handleOpenComplete}
          onRequestClose={handleRequestClose}
          onReturnComplete={handleReturnComplete}
        />
      ) : null}
    </main>
  );
}
