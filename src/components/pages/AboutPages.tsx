"use client";

import { useTranslations } from "next-intl";

export function AboutLeftPage({ titleId }: { titleId: string }) {
  const t = useTranslations("books.about.left");

  return (
    <div className="flex h-full flex-col">
      <p className="font-display text-xs tracking-[0.22em] text-oak uppercase">
        {t("chapter")}
      </p>
      <h2
        id={titleId}
        className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl"
      >
        {t("heading")}
      </h2>
      <p className="mt-0.5 font-display text-sm text-oak italic">{t("role")}</p>
      <div className="my-4 h-px w-16 bg-oak/45" />

      {/* Framed portrait placeholder (lazy-loaded <img> goes here once provided) */}
      <div className="mb-4 flex h-28 w-28 items-center justify-center rounded-sm border border-oak/40 bg-oak/10 p-2 text-center shadow-inner">
        <span className="text-xs leading-snug text-ink/70 italic">
          {t("photoPlaceholder")}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-ink/90 sm:text-[15px]">
        {t("bio")}
      </p>

      <dl className="mt-auto grid grid-cols-1 gap-3 pt-5 text-sm">
        <div className="border-t border-ink/12 pt-2.5">
          <dt className="font-display text-xs tracking-[0.14em] text-oak uppercase">
            {t("locationLabel")}
          </dt>
          <dd className="mt-0.5 text-ink/90">{t("locationValue")}</dd>
        </div>
        <div className="border-t border-ink/12 pt-2.5">
          <dt className="font-display text-xs tracking-[0.14em] text-oak uppercase">
            {t("languagesLabel")}
          </dt>
          <dd className="mt-0.5 text-ink/90">{t("languagesValue")}</dd>
        </div>
      </dl>
    </div>
  );
}

export function AboutRightPage() {
  const t = useTranslations("books.about.right");

  const contacts = [
    { label: t("emailLabel"), value: t("emailValue") },
    { label: t("githubLabel"), value: t("githubValue") },
    { label: t("linkedinLabel"), value: t("linkedinValue") },
  ];

  return (
    <div className="flex h-full flex-col pt-4">
      <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
        {t("heading")}
      </h3>
      <div className="my-3 h-px w-14 bg-oak/45" />
      <p className="text-sm leading-relaxed text-ink/85 sm:text-[15px]">
        {t("intro")}
      </p>

      <ul className="mt-5 space-y-3">
        {contacts.map((item) => (
          <li
            key={item.label}
            className="rounded-sm border border-ink/12 bg-ink/[0.03] px-3.5 py-2.5"
          >
            <span className="block font-display text-xs tracking-[0.16em] text-oak uppercase">
              {item.label}
            </span>
            <span className="mt-0.5 block text-sm text-ink/90">
              {item.value}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        <p className="font-display text-xs tracking-[0.16em] text-oak uppercase">
          {t("resumeHeading")}
        </p>
        <div className="mt-2 rounded-sm border border-dashed border-oak/45 bg-oak/8 px-4 py-3">
          <span className="block font-display text-sm font-semibold text-ink">
            {t("resumeButton")}
          </span>
          <span className="mt-0.5 block text-xs text-ink/75 italic">
            {t("resumeTodo")}
          </span>
        </div>
      </div>
    </div>
  );
}
