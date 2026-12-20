"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/types";
import ProductCard, { toCard } from "./ProductCard";

const KEY = "ss_wishlist_v1";
interface Wishlist {
  slugs: string[];
  ready: boolean;
  toggle: (slug: string) => void;
}
const Ctx = createContext<Wishlist | null>(null);

/** Saved pieces (product slugs), kept in this browser like the cart. */
export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(saved)) setSlugs(saved.filter((s) => typeof s === "string"));
    } catch {
      /* storage unavailable: start empty */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(slugs));
    } catch {
      /* ignore */
    }
  }, [slugs, ready]);

  const toggle = useCallback((slug: string) => setSlugs((l) => (l.includes(slug) ? l.filter((s) => s !== slug) : [...l, slug])), []);
  const value = useMemo(() => ({ slugs, ready, toggle }), [slugs, ready, toggle]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useWishlist() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useWishlist must be used inside <WishlistProvider>");
  return c;
}

export const HeartIcon = ({ size = 18, filled = false }: { size?: number; filled?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 20.3S3.5 15.4 3.5 9.2A4.7 4.7 0 0 1 12 6.5a4.7 4.7 0 0 1 8.5 2.7c0 6.2-8.5 11.1-8.5 11.1z" />
  </svg>
);

/** Heart button on cards and product pages. */
export function WishButton({ slug, name, withLabel }: { slug: string; name: string; withLabel?: boolean }) {
  const { slugs, toggle } = useWishlist();
  const on = slugs.includes(slug);
  return (
    <button type="button" className={[withLabel ? "wish wish-wide" : "wish", on && "is-on"].filter(Boolean).join(" ")} aria-pressed={on} aria-label={`Wishlist: ${name}`} onClick={() => toggle(slug)}>
      <HeartIcon filled={on} />
      {withLabel && <span>{on ? "Saved to wishlist" : "Add to wishlist"}</span>}
    </button>
  );
}

/** The wishlist page's content. Prices and stock are fetched fresh; pieces no longer sold are left out. */
export function WishlistView() {
  const { slugs, ready } = useWishlist();
  const [products, setProducts] = useState<Record<string, Product | null>>({});

  useEffect(() => {
    for (const slug of slugs) {
      if (slug in products) continue;
      fetch(`/api/products/${encodeURIComponent(slug)}`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
        .then((j) => setProducts((p) => ({ ...p, [slug]: j?.product ?? null })));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slugs]);

  if (!ready || slugs.some((s) => !(s in products))) return <p className="muted">Loading your wishlist…</p>;
  const shown = slugs.map((s) => products[s]).filter((p): p is Product => !!p);
  if (!shown.length)
    return (
      <div className="empty">
        <span className="empty-icon">
          <HeartIcon size={34} />
        </span>
        <h2>Nothing saved yet</h2>
        <p className="muted">Tap the heart on any piece to keep it here for later.</p>
        <Link href="/products" className="btn">
          Browse the shop
        </Link>
      </div>
    );
  return (
    <div className="grid">
      {shown.map((p) => (
        <ProductCard key={p.slug} p={toCard(p)} />
      ))}
    </div>
  );
}
