import { JEWELLERY_FALLBACK } from "./constants";
import type { CatalogCollection } from "./types";

/**
 * The backend's collections, plus the built-in Jewellery collection if the admin hasn't set one up yet.
 * Once a "jewellery" collection exists in the admin, that one is used instead.
 */
export function withJewellery(collections: CatalogCollection[]): CatalogCollection[] {
  const has = collections.some((c) => c.key === "jewellery");
  return has ? collections : [...collections, JEWELLERY_FALLBACK];
}

/** Jewellery collection to feature on the home page (admin's if present and non-empty, else the built-in one). */
export function jewelleryOf(collections: CatalogCollection[]): CatalogCollection {
  const c = collections.find((x) => x.key === "jewellery");
  return c && c.categories.length ? c : JEWELLERY_FALLBACK;
}
