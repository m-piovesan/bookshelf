import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { BOOKS } from "@/data/books";
import { routing } from "@/i18n/routing";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const validLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;

  const tMeta = await getTranslations({
    locale: validLocale,
    namespace: "metadata",
  });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px",
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, #4d2f20 0%, #2b180f 60%, #190d07 100%)",
          color: "#EFE3C8",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div
            style={{
              fontSize: "20px",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#E3A857",
            }}
          >
            {tMeta("siteName")}
          </div>
          <div
            style={{
              fontSize: "52px",
              fontWeight: 700,
              lineHeight: 1.12,
              color: "#EFE3C8",
              maxWidth: "820px",
            }}
          >
            {tMeta("title")}
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.4,
              color: "rgba(239, 227, 200, 0.82)",
              maxWidth: "780px",
            }}
          >
            {tMeta("description")}
          </div>
        </div>

        {/* Stylized five-book shelf silhouette */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: "14px",
              paddingLeft: "28px",
              height: "180px",
            }}
          >
            {BOOKS.map((book) => (
              <div
                key={book.id}
                style={{
                  width: `${Math.round(book.widthPx * 0.72)}px`,
                  height: `${Math.round(book.heightPercent * 1.65)}px`,
                  background: book.color,
                  border: "2px solid rgba(0,0,0,0.35)",
                  borderRadius: "4px 4px 0 0",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 6px",
                  color: book.foilColor,
                  fontSize: "16px",
                  fontWeight: 700,
                }}
              >
                <span>{book.romanNumeral}</span>
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    background: book.foilColor,
                    transform: "rotate(45deg)",
                  }}
                />
              </div>
            ))}
          </div>
          <div
            style={{
              width: "100%",
              height: "22px",
              background: "linear-gradient(180deg, #9a673d 0%, #633d21 55%, #3b2418 100%)",
              borderRadius: "3px",
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
