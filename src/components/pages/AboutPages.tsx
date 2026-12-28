"use client";

import { useTranslations } from "next-intl";
import { ResumeEnvelope } from "@/components/ResumeEnvelope";

export function AboutLeftPage({ titleId }: { titleId?: string }) {
  const t = useTranslations("books.about.left");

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
      <p className="mt-0.5 font-display text-sm text-oak italic">{t("role")}</p>
      <div className="my-3 h-px w-16 bg-oak/45" />

      <div className="mb-3 flex h-24 w-24 shrink-0 items-center justify-center rounded-sm border border-oak/40 bg-oak/10 p-2 text-center shadow-inner">
        <span className="text-xs leading-snug text-ink/70 italic">
          {t("photoPlaceholder")}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-ink/90">{t("bio")}</p>

      <dl className="mt-auto grid grid-cols-1 gap-2.5 pt-3 text-sm">
        <div className="border-t border-ink/12 pt-2">
          <dt className="font-display text-xs tracking-[0.14em] text-oak uppercase">
            {t("locationLabel")}
          </dt>
          <dd className="mt-0.5 text-ink/90">{t("locationValue")}</dd>
        </div>
        <div className="border-t border-ink/12 pt-2">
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
    {
      label: t("emailLabel"),
      value: t("emailValue"),
      href: "mailto:matheusmoraespiovesan@gmail.com",
      external: false,
    },
    {
      label: t("githubLabel"),
      value: t("githubValue"),
      href: "https://github.com/m-piovesan",
      external: true,
    },
    {
      label: t("linkedinLabel"),
      value: t("linkedinValue"),
      href: "https://linkedin.com/in/matheus-mpiovesan",
      external: true,
    },
  ];

  return (
    <div className="flex h-full flex-col pt-2">
      <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
        {t("heading")}
      </h3>
      <div className="my-2.5 h-px w-14 bg-oak/45" />
      <p className="text-sm leading-relaxed text-ink/85">{t("intro")}</p>

      <ul className="mt-5 space-y-3">
        {contacts.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="block rounded-sm border border-ink/12 bg-ink/3 px-3.5 py-2.5 transition-colors hover:border-oak/45 hover:bg-oak/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak"
            >
              <span className="block font-display text-xs tracking-[0.16em] text-oak uppercase">
                {item.label}
              </span>
              <span className="mt-0.5 block text-sm text-ink/90 underline decoration-oak/40 underline-offset-2">
                {item.value}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AboutResumeLeftPage() {
  const t = useTranslations("books.about.resume");

  return (
    <div className="flex h-full flex-col">
      <p className="font-display text-xs tracking-[0.22em] text-oak uppercase">
        {t("chapter")}
      </p>
      <h3 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-[26px]">
        {t("heading")}
      </h3>
      <div className="my-3.5 h-px w-16 bg-oak/45" />

      <p className="text-sm leading-relaxed text-ink/90 sm:text-[15px]">
        {t("intro")}
      </p>

      <p className="mt-5 rounded-sm border border-oak/30 bg-oak/8 p-4 text-sm leading-relaxed text-ink/85 italic">
        {t("instruction")}
      </p>
    </div>
  );
}

export function AboutResumeRightPage() {
  return <ResumeEnvelope />;
}
