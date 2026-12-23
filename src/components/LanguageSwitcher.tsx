"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { type AppLocale, routing } from "@/i18n/routing";

export function LanguageSwitcher() {
  const activeLocale = useLocale() as AppLocale;
  const t = useTranslations("languageSwitcher");
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function handleLocaleChange(nextLocale: AppLocale) {
    if (nextLocale === activeLocale) return;

    // Read live window.location.search so history.replaceState updates (like ?book=<id>) are always preserved
    const liveSearch =
      typeof window !== "undefined" ? window.location.search : "";
    const target = liveSearch ? `${pathname}${liveSearch}` : pathname;

    startTransition(() => {
      router.replace(target, { locale: nextLocale });
    });
  }

  return (
    <nav
      aria-label={t("navLabel")}
      className="fixed top-4 right-4 z-50 flex items-center gap-1 rounded-full border border-lamp-amber/30 bg-walnut/90 p-1 shadow-lg backdrop-blur-sm"
    >
      {routing.locales.map((locale) => {
        const isActive = locale === activeLocale;
        const languageName = t(`locales.${locale}.name`);
        const shortLabel = t(`locales.${locale}.short`);

        return (
          <button
            key={locale}
            type="button"
            disabled={isPending}
            aria-current={isActive ? "true" : undefined}
            aria-label={t("switchTo", { language: languageName })}
            onClick={() => handleLocaleChange(locale)}
            className={`min-h-10 min-w-11 cursor-pointer rounded-full px-3 py-1.5 font-display text-xs font-semibold tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lamp-amber disabled:cursor-wait ${
              isActive
                ? "bg-lamp-amber text-ink shadow-sm"
                : "text-paper/80 hover:bg-oak/40 hover:text-paper"
            }`}
          >
            {shortLabel}
          </button>
        );
      })}
    </nav>
  );
}
