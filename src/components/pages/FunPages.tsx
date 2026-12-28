"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

export function FunLeftPage({ titleId }: { titleId?: string }) {
  const t = useTranslations("books.fun.left");

  return (
    <div className="flex h-full flex-col">
      <p className="font-display text-xs tracking-[0.22em] text-oak uppercase">
        {t("chapter")}
      </p>

      <h2
        id={titleId}
        className="mt-1 font-display text-2xl font-semibold text-ink sm:text-[26px]"
      >
        {t("heading")}
      </h2>
      
      <p className="mt-0.5 text-sm text-oak italic">{t("intro")}</p>
      
      <div className="my-3.5 h-px w-16 bg-oak/45" />

      <div className="space-y-3.5 text-sm leading-relaxed text-ink/88">
        <div>
          <h3 className="font-display text-base font-semibold text-ink">
            {t("hobby1Title")}
          </h3>
      
          <p className="mt-0.5">{t("hobby1Body")}</p>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold text-ink">
            {t("hobby2Title")}
          </h3>
      
          <p className="mt-0.5">{t("hobby2Body")}</p>
        </div>

        <div className="rounded-sm border border-oak/35 bg-oak/10 p-3">
          <h3 className="font-display text-xs tracking-[0.18em] text-oak uppercase">
            {t("curiosityTitle")}
          </h3>
      
          <p className="mt-1 text-ink/90">{t("curiosityBody")}</p>
        </div>
      </div>
    </div>
  );
}

export function FunRightPage() {
  const locale = useLocale();
  const t = useTranslations("books.fun.right");
  const [stamps, setStamps] = useState<string[]>([]);

  const notes = [t("note1"), t("note2"), t("note3")];
  const currentNote = notes[stamps.length % notes.length];

  function handleStamp() {
    const formatted = new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "short",
      day: "2-digit",
    }).format(new Date());
    setStamps((prev) => [...prev.slice(-3), formatted]);
  }

  return (
    <div className="flex h-full flex-col pt-2">
      <p className="font-display text-xs tracking-[0.22em] text-oak uppercase">
        {t("chapter")}
      </p>
      
      <h3 className="mt-1 font-display text-xl font-semibold text-ink sm:text-2xl">
        {t("heading")}
      </h3>
      
      <div className="my-2.5 h-px w-14 bg-oak/45" />

      {/* Vintage library date-due slip mini-interaction */}
      <div className="flex flex-1 flex-col rounded-sm border border-ink/25 bg-[#f7edd6] p-3.5 shadow-inner">
        <p className="border-b border-ink/20 pb-1.5 text-center font-display text-xs tracking-[0.18em] text-ink/80 uppercase">
          {t("cardSubtitle")}
        </p>

        <div className="my-2 flex-1 space-y-1.5">
          {Array.from({ length: 4 }).map((_, index) => {
            const stampDate = stamps[index];
            return (
              <div
                key={index}
                className="flex h-7 items-center justify-between border-b border-ink/15 px-1 text-xs"
              >
                <span className="font-mono text-ink/70">
                  {stampDate ?? ""}
                </span>
      
                {stampDate ? (
                  <span className="-rotate-3 rounded-xs border border-book-oxblood/70 px-1.5 py-0.5 font-display text-[10px] font-bold tracking-[0.12em] text-book-oxblood">
                    {t("stampedBadge")}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>

        <p className="mb-2.5 text-xs leading-relaxed text-ink/80 italic">
          {currentNote}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/15 pt-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleStamp}
              className="cursor-pointer rounded-sm bg-book-oxblood px-3 py-1.5 font-display text-xs font-semibold tracking-wider text-paper transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak"
            >
              {t("stampButton")}
            </button>
      
            {stamps.length > 0 ? (
              <button
                type="button"
                onClick={() => setStamps([])}
                className="cursor-pointer rounded-sm border border-ink/25 px-2.5 py-1.5 text-xs text-ink/80 transition-colors hover:bg-ink/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak"
              >
                {t("resetButton")}
              </button>
            ) : null}
          </div>
      
          <span className="text-xs text-ink/70">
            {t("stampCount", { count: stamps.length })}
          </span>
        </div>
      </div>
    </div>
  );
}
