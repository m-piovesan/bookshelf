"use client";

import { useTranslations } from "next-intl";

export function ExperienceLeftPage({ titleId }: { titleId: string }) {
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
      <div className="my-4 h-px w-16 bg-oak/45" />

      <p className="text-sm leading-relaxed text-ink/90 sm:text-[15px]">
        {t("summary")}
      </p>

      <div className="mt-6">
        <h3 className="font-display text-xs tracking-[0.18em] text-oak uppercase">
          {t("highlightsLabel")}
        </h3>
        <ul className="mt-2.5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink/85">
          <li>{t("highlight1")}</li>
          <li>{t("highlight2")}</li>
        </ul>
      </div>
    </div>
  );
}

export function ExperienceRightPage() {
  const t = useTranslations("books.experience.right");

  const previousRoles = ["mindtech", "bellosoft", "united"] as const;

  return (
    <div className="flex h-full flex-col pt-4">
      <p className="font-display text-xs tracking-[0.22em] text-oak uppercase">
        {t("chapter")}
      </p>
      <div className="my-3 h-px w-14 bg-oak/45" />

      <ol className="space-y-4">
        {previousRoles.map((key) => (
          <li
            key={key}
            className="border-b border-ink/12 pb-3.5 last:border-b-0 last:pb-0"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-2">
              <h3 className="font-display text-lg font-semibold text-ink">
                {t(`${key}.company`)}
              </h3>
              <span className="text-xs text-ink/70 italic">
                {t(`${key}.period`)}
              </span>
            </div>
            <p className="text-xs font-medium text-oak">{t(`${key}.role`)}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/85">
              {t(`${key}.summary`)}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
