"use client";

import { useTranslations } from "next-intl";

export function ExperienceCurrentPage({ titleId }: { titleId?: string }) {
  const t = useTranslations("books.experience.left");

  return (
    <div className="flex h-full flex-col">
      <p className="font-display text-xs tracking-[0.22em] text-oak uppercase">
        {t("chapter")}
      </p>

      <h2
        id={titleId}
        className="mt-1 font-display text-2xl font-semibold text-ink sm:text-[26px]"
      >
        {t("role")}
      </h2>
      
      <p className="mt-1 font-display text-base font-medium text-oak">
        {t("company")}
      </p>
      
      <p className="mt-1 text-xs text-ink/70 italic">{t("period")}</p>
      
      <div className="my-3.5 h-px w-16 bg-oak/45" />

      <p className="text-sm leading-relaxed text-ink/90 sm:text-[15px]">
        {t("summary")}
      </p>

      <div className="mt-5">
        <h3 className="font-display text-xs tracking-[0.18em] text-oak uppercase">
          {t("highlightsLabel")}
        </h3>
      
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink/85">
          <li>{t("highlight1")}</li>
          <li>{t("highlight2")}</li>
        </ul>
      </div>
    </div>
  );
}

export function ExperiencePreviousPage({
  companyKey,
  showChapterEyebrow = false,
}: {
  companyKey: "mindtech" | "bellosoft" | "united";
  showChapterEyebrow?: boolean;
}) {
  const t = useTranslations("books.experience.right");

  return (
    <div className="flex h-full flex-col pt-2">
      {showChapterEyebrow ? (
        <p className="font-display text-xs tracking-[0.22em] text-oak uppercase">
          {t("chapter")}
        </p>
      ) : (
        <p className="font-display text-xs tracking-[0.22em] text-oak uppercase">
          {t("chapter")}
        </p>
      )}
      
      <h3 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-[26px]">
        {t(`${companyKey}.company`)}
      </h3>
      
      <p className="mt-1 font-display text-sm font-medium text-oak">
        {t(`${companyKey}.role`)}
      </p>
      
      <p className="mt-1 text-xs text-ink/70 italic">
        {t(`${companyKey}.period`)}
      </p>
      
      <div className="my-3.5 h-px w-16 bg-oak/45" />

      <p className="text-sm leading-relaxed text-ink/90 sm:text-[15px]">
        {t(`${companyKey}.summary`)}
      </p>
    </div>
  );
}
