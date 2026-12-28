"use client";

import { useTranslations } from "next-intl";

function ProjectCard({ projectKey }: { projectKey: "project1" | "project2" | "project3" }) {
  const t = useTranslations("books.projects.left");

  return (
    <article className="rounded-sm border border-ink/12 bg-ink/3 p-3.5">
      <h3 className="font-display text-base font-semibold text-ink">
        {t(`${projectKey}.name`)}
      </h3>
      
      <p className="mt-1 text-sm leading-relaxed text-ink/85">
        {t(`${projectKey}.description`)}
      </p>
      
      <p className="mt-2 text-xs text-ink/75">
        <span className="font-semibold text-oak">{t("stackLabel")}:</span>{" "}
        {t(`${projectKey}.stack`)}
      </p>
      
      <p className="mt-0.5 text-xs text-ink/75">
        <span className="font-semibold text-oak">{t("linksLabel")}:</span>{" "}
        {t(`${projectKey}.links`)}
      </p>
    </article>
  );
}

export function ProjectsSpreadOneLeft({ titleId }: { titleId?: string }) {
  const t = useTranslations("books.projects.left");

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
      
      <div className="my-3 h-px w-16 bg-oak/45" />

      <div className="space-y-3.5">
        <ProjectCard projectKey="project1" />
        <ProjectCard projectKey="project2" />
      </div>
    </div>
  );
}

export function ProjectsSpreadOneRight() {
  const t = useTranslations("books.projects.left");

  return (
    <div className="flex h-full flex-col pt-2">
      <p className="font-display text-xs tracking-[0.22em] text-oak uppercase">
        {t("chapter")}
      </p>
      
      <div className="my-3 h-px w-14 bg-oak/45" />

      <ProjectCard projectKey="project3" />
    </div>
  );
}

export function SkillsPageLeft() {
  const t = useTranslations("books.projects.right");

  const categories = [
    { label: t("frontendLabel"), items: t("frontendItems") },
    { label: t("languagesLabel"), items: t("languagesItems") },
  ];

  return (
    <div className="flex h-full flex-col">
      <p className="font-display text-xs tracking-[0.22em] text-oak uppercase">
        {t("chapter")}
      </p>
      
      <h3 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-[26px]">
        {t("heading")}
      </h3>
      
      <div className="my-3.5 h-px w-16 bg-oak/45" />

      <div className="space-y-5">
        {categories.map((category) => (
          <section
            key={category.label}
            className="border-b border-ink/12 pb-4 last:border-b-0"
          >
            <h4 className="font-display text-xs tracking-[0.16em] text-oak uppercase">
              {category.label}
            </h4>
      
            <p className="mt-1.5 text-sm leading-relaxed text-ink/88 sm:text-[15px]">
              {category.items}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}

export function SkillsPageRight() {
  const t = useTranslations("books.projects.right");

  const categories = [
    { label: t("backendDataLabel"), items: t("backendDataItems") },
    { label: t("workflowLabel"), items: t("workflowItems") },
  ];

  return (
    <div className="flex h-full flex-col pt-2">
      <p className="font-display text-xs tracking-[0.22em] text-oak uppercase">
        {t("chapter")}
      </p>
      
      <div className="my-3.5 h-px w-14 bg-oak/45" />

      <div className="space-y-5">
        {categories.map((category) => (
          <section
            key={category.label}
            className="border-b border-ink/12 pb-4 last:border-b-0"
          >
            <h4 className="font-display text-xs tracking-[0.16em] text-oak uppercase">
              {category.label}
            </h4>
      
            <p className="mt-1.5 text-sm leading-relaxed text-ink/88 sm:text-[15px]">
              {category.items}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
