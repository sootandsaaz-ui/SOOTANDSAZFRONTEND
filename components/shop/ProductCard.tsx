import Link from "next/link";
import { formatINR } from "@/lib/format";
import { WishButton } from "./Wishlist";

export interface CardProduct {
  slug: string;
  name: string;
  price: number;
  mrp?: number | null;
  image?: string;
  /** Optional second photo, shown on hover. */
  hoverImage?: string;
  category?: string;
  sizes?: string[];
  stock: number;
  featured?: boolean;
  isNew?: boolean;
  hasOptions?: boolean;
}

const NEW_FOR_DAYS = 30;

/** One badge per card, in priority order. */
function badge(p: CardProduct): { text: string; cls: string } | null {
  if (p.stock === 0) return { text: "Sold out", cls: "tag-dark" };
  if (p.stock <= 5) return { text: `Only ${p.stock} left`, cls: "tag-warn" };
  if (p.featured) return { text: "Bestseller", cls: "tag-gold" };
  if (p.isNew) return { text: "New in", cls: "tag-light" };
  return null;
}

export default function ProductCard({ p }: { p: CardProduct }) {
  const off = p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  const b = badge(p);
  return (
    <div className="card">
    <Link href={`/products/${p.slug}`}>
      <div className="card-img">
        {p.image ? (
          <>
            <img src={p.image} alt={p.name} loading="lazy" />
            {p.hoverImage && <img src={p.hoverImage} alt="" loading="lazy" className="card-img-alt" aria-hidden="true" />}
          </>
        ) : (
          <div className="img-placeholder">{p.name[0]}</div>
        )}
        <div className="card-tags">
          {off > 0 && p.stock > 0 && <span className="tag tag-sale">-{off}%</span>}
          {b && <span className={`tag ${b.cls}`}>{b.text}</span>}
        </div>
        {p.stock > 0 && <span className="card-cta">{p.hasOptions ? "Choose options" : "View piece"}</span>}
      </div>
      <div className="card-body">
        <h3>{p.name}</h3>
        <p className="price">
          {formatINR(p.price)}
          {off > 0 && <s>{formatINR(p.mrp!)}</s>}
        </p>
        {!!p.sizes?.length && (
          <p className="card-sizes" aria-label="Sizes">
            {p.sizes.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </p>
        )}
      </div>
    </Link>
    <WishButton slug={p.slug} name={p.name} />
    </div>
  );
}

/** Map a lean Product document to card props. */
export const toCard = (p: {
  slug: string;
  name: string;
  price: number;
  mrp?: number | null;
  images: string[];
  sizes?: string[];
  category: string;
  stock: number;
  featured?: boolean;
  createdAt?: Date | string;
}): CardProduct => ({
  slug: p.slug,
  name: p.name,
  price: p.price,
  mrp: p.mrp,
  image: p.images[0],
  hoverImage: p.images[1],
  category: p.category,
  sizes: p.sizes,
  stock: p.stock,
  featured: p.featured,
  hasOptions: (p.sizes?.length ?? 0) > 1,
  isNew: !!p.createdAt && Date.now() - new Date(p.createdAt).getTime() < NEW_FOR_DAYS * 864e5,
});
