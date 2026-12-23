import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Bookshelf } from "@/components/Bookshelf";
import { SrBookCatalog } from "@/components/SrBookCatalog";
import { routing } from "@/i18n/routing";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <>
      <Bookshelf />
      <SrBookCatalog locale={locale} />
    </>
  );
}
