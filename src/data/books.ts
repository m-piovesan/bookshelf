export type BookId = "about" | "education" | "experience" | "projects" | "fun";

export type BookSpineStyle =
  | "ribbed-leather"
  | "classic-cloth"
  | "gilded-tome"
  | "linen-bound"
  | "pocket-edition";

export interface BookConfig {
  id: BookId;
  order: number;
  romanNumeral: string;
  /** Primary cover & spine color (hex) */
  color: string;
  /** Deeper shade for spine edge curvature & inner shadow */
  shadeColor: string;
  /** Spine lettering & foil rule color (WCAG AA compliant against `color`) */
  foilColor: string;
  /** Relative height percentage within the shelf row (0–100) */
  heightPercent: number;
  /** Desktop spine width in pixels */
  widthPx: number;
  /** Mobile spine width in pixels (always >= 44px for touch targets) */
  mobileWidthPx: number;
  spineStyle: BookSpineStyle;
  /** Optional subtle bookmark ribbon peeking from the top edge */
  ribbonColor?: string;
  /** Whether a tucked envelope visibly peeks out from the top of the closed book */
  hasTuckedEnvelope?: boolean;
}

export const BOOKS: readonly BookConfig[] = [
  {
    id: "about",
    order: 1,
    romanNumeral: "I",
    color: "#1F4D3A",
    shadeColor: "#133124",
    foilColor: "#E8C97E",
    heightPercent: 93,
    widthPx: 108,
    mobileWidthPx: 58,
    spineStyle: "ribbed-leather",
    hasTuckedEnvelope: true,
  },
  {
    id: "education",
    order: 2,
    romanNumeral: "II",
    color: "#1E2F4F",
    shadeColor: "#121D33",
    foilColor: "#E8C97E",
    heightPercent: 97,
    widthPx: 98,
    mobileWidthPx: 54,
    spineStyle: "classic-cloth",
  },
  {
    id: "experience",
    order: 3,
    romanNumeral: "III",
    color: "#6E2326",
    shadeColor: "#461417",
    foilColor: "#F0D58C",
    heightPercent: 100,
    widthPx: 120,
    mobileWidthPx: 64,
    spineStyle: "gilded-tome",
    ribbonColor: "#E3A857",
  },
  {
    id: "projects",
    order: 4,
    romanNumeral: "IV",
    color: "#B8862B",
    shadeColor: "#855D18",
    foilColor: "#231710",
    heightPercent: 89,
    widthPx: 104,
    mobileWidthPx: 56,
    spineStyle: "linen-bound",
  },
  {
    id: "fun",
    order: 5,
    romanNumeral: "V",
    color: "#4B2D47",
    shadeColor: "#2E1A2C",
    foilColor: "#F2DFB6",
    heightPercent: 84,
    widthPx: 92,
    mobileWidthPx: 52,
    spineStyle: "pocket-edition",
    ribbonColor: "#D96B52",
  },
] as const;

export function getBookById(id: string): BookConfig | undefined {
  return BOOKS.find((book) => book.id === id);
}
