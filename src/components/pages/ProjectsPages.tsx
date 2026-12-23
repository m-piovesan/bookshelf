"use client";

import { useTranslations } from "next-intl";

export function ProjectsLeftPage({ titleId }: { titleId: string }) {
  const t = useTranslations("books.projects.left");
  const projectKeys = ["project1", "project2", "project3"] as const;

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
      <div className="my-3.5 h-px w-16 bg-oak/45" />

      <div className="space-y-4">
        {projectKeys.map((key) => (
          <article
            key={key}
            className="rounded-sm border border-ink/12 bg-ink/[0.03] p-3.5"
          >
            <h3 className="font-display text-base font-semibold text-ink">
              {t(`${key}.name`)}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-ink/85">
              {t(`${key}.description`)}
            </p>
            <p className="mt-2 text-xs text-ink/75">
              <span className="font-semibold text-oak">{t("stackLabel")}:</span>{" "}
              {t(`${key}.stack`)}
            </p>
            <p className="mt-0.5 text-xs text-ink/75">
              <span className="font-semibold text-oak">{t("linksLabel")}:</span>{" "}
              {t(`${key}.links`)}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function ProjectsRightPage() {
  const t = useTranslations("books.projects.right");

  const categories = [
    { label: t("frontendLabel"), items: t("frontendItems") },
    { label: t("languagesLabel"), items: t("languagesItems") },
    { label: t("backendDataLabel"), items: t("backendDataItems") },
    { label: t("workflowLabel"), items: t("workflowItems") },
  ];

  return (
    <div className="flex h-full flex-col pt-4">
      <p className="font-display text-xs tracking-[0.22em] text-oak uppercase">
        {t("chapter")}
      </p>
      <h3 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-[26px]">
        {t("heading")}
      </h3>
      <div className="my-3.5 h-px w-16 bg-oak/45" />

      <div className="space-y-4">
        {categories.map((category) => (
          <section
            key={category.label}
            className="border-b border-ink/12 pb-3 last:border-b-0"
          >
            <h4 className="font-display text-xs tracking-[0.16em] text-oak uppercase">
              {category.label}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/88">
              {category.items}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
