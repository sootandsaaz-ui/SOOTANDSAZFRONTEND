import type { Metadata } from "next";
import Link from "next/link";
import { GemIcon, WhatsAppIcon } from "@/components/shop/Icons";
import PillMenu, { type MenuGroup } from "@/components/shop/PillMenu";
import ProductCard, { toCard } from "@/components/shop/ProductCard";
import { api } from "@/lib/api";
import { JEWELLERY_FALLBACK, waLink, type CollectionKey } from "@/lib/constants";
import type { Product } from "@/lib/types";

/** Search-friendly titles for each category and collection. */
const SEO: Record<string, [string, string]> = {
  clothing: ["Women's Ethnic Clothing: Kurtis, Co-ord Sets & Suits", "Hand block-printed cotton kurtis, short kurtis, co-ord sets, festive suits and patchwork tops, made in Jodhpur."],
  jewellery: ["Handpicked Jewellery: Necklaces, Bangles, Rings & Jhumkas", "Necklaces, bangles, rings and jhumkas, handpicked to wear with our block-printed kurtis and suits."],
  accessories: ["Accessories: Bandanas, Scarves & Bags", "Bandanas, scarves and bags to finish your look, from Soot & Saaz in Jodhpur."],
};

export async function generateMetadata({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }): Promise<Metadata> {
  const sp = await searchParams;
  const one = (k: string) => (Array.isArray(sp[k]) ? sp[k][0] : sp[k]) || "";
  const category = one("category");
  const collection = one("collection");
  // Filtered, sorted and searched views are copies of these pages: point Google at the main one.
  if (category) {
    const name = category.slice(0, 40);
    return {
      title: `${name} for Women: Shop Online`,
      description: `Shop ${name.toLowerCase()} from Soot & Saaz: hand block-printed and made in small batches in Jodhpur. Secure payment and delivery across India.`,
      alternates: { canonical: `/products?category=${encodeURIComponent(name)}` },
    };
  }
  const seo = SEO[collection];
  if (seo) return { title: seo[0], description: seo[1], alternates: { canonical: `/products?collection=${collection}` } };
  return {
    title: "Shop All: Block Print Kurtis, Co-ord Sets & Jewellery",
    description: "Shop every Soot & Saaz piece: hand block-printed kurtis, co-ord sets, festive suits, patchwork tops and handpicked jewellery from Jodhpur.",
    alternates: { canonical: "/products" },
    robots: one("q") ? { index: false, follow: true } : undefined,
  };
}

type Params = { category?: string; collection?: string; q?: string; sort?: string; size?: string; price?: string; stock?: string };
type ListData = {
  products: Product[];
  chips: string[];
  collection: { key: CollectionKey; label: string } | null;
  collections: { key: CollectionKey; label: string }[];
};

const SORTS = [
  ["new", "Newest"],
  ["price-asc", "Price: low to high"],
  ["price-desc", "Price: high to low"],
] as const;
const PRICES: Record<string, { label: string; min: number; max: number }> = {
  "0-999": { label: "Under ₹1,000", min: 0, max: 999 },
  "1000-2500": { label: "₹1,000 – ₹2,500", min: 1000, max: 2500 },
  "2501-5000": { label: "₹2,501 – ₹5,000", min: 2501, max: 5000 },
  "5001-up": { label: "Above ₹5,000", min: 5001, max: Infinity },
};
const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL", "3XL"];
const rank = (s: string) => SIZE_ORDER.indexOf(s) + 1 || 99;
const JEWEL_NAMES = JEWELLERY_FALLBACK.categories.map((c) => c.name);

const bySort = (sort: string) => (a: Product, b: Product) =>
  sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime();

export default async function ProductsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const raw = await searchParams;
  // ?size=S&size=M arrives as a list: use the first value.
  const one = (k: string) => (Array.isArray(raw[k]) ? raw[k][0] : raw[k]) || undefined;
  const category = one("category");
  const q = one("q")?.trim() || undefined;
  const sort = SORTS.find(([k]) => k === one("sort"))?.[0] ?? "new";
  const size = one("size");
  const price = Object.keys(PRICES).find((k) => k === one("price"));
  const stock = one("stock") ? "1" : undefined;

  const query = (extra: Record<string, string | undefined>) => {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(extra)) if (v) qs.set(k, v);
    if (q) qs.set("q", q);
    qs.set("sort", sort);
    return `/api/products?${qs}`;
  };

  const data = await api<ListData>(query({ category, collection: one("collection") }), { cached: !q });
  let { products, chips } = data;
  let col = data.collection;
  // The admin hasn't set up a Jewellery collection yet: use the built-in jewellery categories.
  const jewelFallback = !data.collections.some((c) => c.key === "jewellery");
  const collections = jewelFallback ? [...data.collections, { key: JEWELLERY_FALLBACK.key, label: JEWELLERY_FALLBACK.label }] : data.collections;
  if (jewelFallback && !category && one("collection") === "jewellery") {
    const lists = await Promise.all(JEWEL_NAMES.map((c) => api<ListData>(query({ category: c }), { cached: !q }).then((d) => d.products).catch(() => [])));
    products = lists.flat().sort(bySort(sort));
    chips = JEWEL_NAMES;
    col = { key: "jewellery", label: JEWELLERY_FALLBACK.label };
  } else if (jewelFallback && category && JEWEL_NAMES.includes(category)) {
    chips = JEWEL_NAMES;
    col = { key: "jewellery", label: JEWELLERY_FALLBACK.label };
  }
  const collection = col?.key;
  const isJewellery = collection === "jewellery";

  // Size, price and stock filters narrow the list the backend returned.
  const sizes = [...new Set(products.flatMap((p) => p.sizes))].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
  const band = price ? PRICES[price] : null;
  const shown = products.filter((p) => (!size || p.sizes.includes(size)) && (!band || (p.price >= band.min && p.price <= band.max)) && (!stock || p.stock > 0));

  /** This page's address with some choices changed (undefined removes one). */
  const href = (change: Params) => {
    const sp = new URLSearchParams();
    const next: Params = { category, collection: category ? undefined : collection, q, sort: sort === "new" ? undefined : sort, size, price, stock, ...change };
    for (const [k, v] of Object.entries(next)) if (v) sp.set(k, v);
    const s = sp.toString();
    return s ? `/products?${s}` : "/products";
  };

  const filters: MenuGroup[] = [
    {
      title: "Category",
      options: [
        { label: "All", href: href({ category: undefined, collection }), active: !category },
        ...chips.map((c) => ({ label: c, href: href({ category: c, collection: undefined }), active: c === category })),
      ],
    },
    { title: "Size", options: sizes.map((s) => ({ label: s, href: href({ size: s === size ? undefined : s }), active: s === size })) },
    { title: "Price", options: Object.entries(PRICES).map(([k, p]) => ({ label: p.label, href: href({ price: k === price ? undefined : k }), active: k === price })) },
    { title: "Availability", options: [{ label: "In stock only", href: href({ stock: stock ? undefined : "1" }), active: !!stock }] },
  ].filter((g) => g.options.length > 0);
  const filterCount = [category, size, price, stock].filter(Boolean).length;
  const clearHref = href({ category: undefined, collection, size: undefined, price: undefined, stock: undefined });
  const sorts = SORTS.map(([k, label]) => ({ label, href: href({ sort: k === "new" ? undefined : k }), active: k === sort }));
  const title = category ?? col?.label ?? "All products";

  return (
    <div className="container wide shop">
      <div className="shop-top">
        <nav className="shop-tabs" aria-label="Collections">
          <Link href="/products" className={!collection ? "is-active" : ""}>
            All products
          </Link>
          {collections.map((c) => (
            <Link key={c.key} href={`/products?collection=${c.key}`} className={collection === c.key ? "is-active" : ""}>
              {c.label}
            </Link>
          ))}
        </nav>
        <div className="shop-pills">
          <PillMenu label="Sort by" closeOnPick groups={[{ options: sorts }]} />
          <PillMenu label="Filter" count={filterCount} groups={filters} clearHref={clearHref} />
        </div>
      </div>

      <div className="shop-title">
        <h1>{title}</h1>
        <p>
          {shown.length} {shown.length === 1 ? "piece" : "pieces"}
          {q && (
            <>
              {" "}
              for “{q}” · <Link href={href({ q: undefined })}>clear search</Link>
            </>
          )}
        </p>
      </div>

      {one("gone") && (
        <p className="notice" role="status">
          That piece is no longer available. We work in small batches, so here&apos;s what&apos;s in the shop right now.
        </p>
      )}

      {shown.length ? (
        <div className="grid">
          {shown.map((p, i) => (
            <div key={String(p._id)} data-reveal="wipe" style={{ "--d": `${(i % 4) * 90}ms` } as React.CSSProperties}>
              <ProductCard p={toCard(p)} />
            </div>
          ))}
        </div>
      ) : products.length ? (
        <div className="empty">
          <h2>No pieces match those filters</h2>
          <Link href={clearHref} className="btn">
            Clear filters
          </Link>
        </div>
      ) : (
        <div className="empty empty-wa">
          <span className="empty-icon">{isJewellery ? <GemIcon size={34} /> : <WhatsAppIcon size={34} />}</span>
          <h2>{isJewellery ? "New designs are on their way" : "Nothing here just yet"}</h2>
          <p className="muted">
            {isJewellery
              ? `New ${(category ?? "jewellery").toLowerCase()} designs arrive in small batches. Have a question about what's coming next? Just ask.`
              : "New drops are announced on Instagram first. Looking for something in particular? Just ask."}
          </p>
          <div className="row" style={{ justifyContent: "center" }}>
            <a href={waLink(`Hi! I have a question about your ${(category ?? title).toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg">
              <WhatsAppIcon size={20} /> Ask on WhatsApp
            </a>
            <Link href="/products" className="btn btn-light btn-lg">
              See everything
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
