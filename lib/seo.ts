/** The shop's public address, for search engines and link previews. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.sootandsaaz.com").replace(/\/$/, "");

/** Words people search for that describe the shop. Used in page descriptions and the keywords tag. */
export const KEYWORDS = [
  "Soot and Saaz",
  "Soot & Saaz",
  "block print kurti",
  "short kurti",
  "cotton kurti online",
  "hand block printed kurti",
  "co-ord set for women",
  "festive suit set",
  "patchwork kantha top",
  "Jaipuri print kurti",
  "Jodhpur clothing",
  "handmade clothing India",
  "ethnic wear for women",
  "oxidised jewellery",
  "handpicked necklaces",
  "bangles online",
  "jhumkas",
  "rings for women",
];

/** Text for search results: plain, one line, at most `max` characters. */
export const snippet = (s: string, max = 160) => {
  const t = s.replace(/\s+/g, " ").trim();
  return t.length > max ? `${t.slice(0, max - 1).replace(/\s+\S*$/, "")}…` : t;
};

/** Structured data for Google, as a <script> tag's contents. "<" is escaped so text can't close the tag. */
export const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
