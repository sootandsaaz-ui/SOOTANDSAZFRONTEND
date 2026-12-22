import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AddToCart from "@/components/shop/AddToCart";
import ProductCard, { toCard } from "@/components/shop/ProductCard";
import { WishButton } from "@/components/shop/Wishlist";
import ProductGallery from "@/components/shop/ProductGallery";
import { FREE_SHIPPING_ABOVE, waLink } from "@/lib/constants";
import { apiOrNull } from "@/lib/api";
import { formatINR } from "@/lib/format";
import { jsonLd, SITE_URL, snippet } from "@/lib/seo";
import type { Product } from "@/lib/types";

type P = Promise<{ slug: string }>;

/** Product + related, or null if it doesn't exist / is hidden. */
const load = (slug: string) => apiOrNull<{ product: Product; related: Product[] }>(`/api/products/${encodeURIComponent(slug)}`, { cached: true });

export async function generateMetadata({ params }: { params: P }): Promise<Metadata> {
  const p = (await load((await params).slug))?.product;
  if (!p) return { title: "Shop" };
  const description = snippet(p.description || `${p.name}: ${p.category.toLowerCase()} from Soot & Saaz, handmade in small batches in Jodhpur.`);
  return {
    title: `${p.name} | ${p.category}`,
    description,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: p.name, description, images: p.images.slice(0, 4) },
  };
}

/** What to show instead of size buttons for products without sizes. */
const UNSIZED: Record<string, string> = {
  Sarees: "Free size",
  Dupattas: "Free size",
  Fabrics: "Sold per piece",
  Necklaces: "Adjustable",
  Earrings: "One pair",
  Rings: "Adjustable",
};

export default async function ProductPage({ params }: { params: P }) {
  const data = await load((await params).slug);
  // Deleted or hidden products: show what is available instead of a dead end.
  if (!data) redirect("/products?gone=1");
  const { product: p, related } = data;

  const off = p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;

  return (
    <div className="container page-pad">
      <nav className="crumbs">
        <Link href="/">Home</Link> / <Link href="/products">Shop</Link> / <Link href={`/products?category=${encodeURIComponent(p.category)}`}>{p.category}</Link>
      </nav>
      <div className="product">
        <ProductGallery images={p.images} name={p.name} />
        <div className="details">
          <p className="eyebrow">{p.category}</p>
          <h1>{p.name}</h1>
          <p className="price big">
            {formatINR(p.price)}
            {off > 0 && (
              <>
                <s>{formatINR(p.mrp!)}</s>
                <span className="off">{off}% off</span>
              </>
            )}
          </p>
          <p className="muted">Inclusive of all taxes</p>
          <AddToCart
            productId={String(p._id)}
            slug={p.slug}
            name={p.name}
            price={p.price}
            image={p.images[0]}
            sizes={p.sizes}
            stock={p.stock}
            noSizeLabel={UNSIZED[p.category] ?? "One size"}
          />
          <WishButton slug={p.slug} name={p.name} withLabel />
          {p.description && <div className="description">{p.description}</div>}
          <ul className="assurances">
            <li>Handcrafted. Small variations in weave, print or finish are part of its character.</li>
            <li>
              Free shipping on orders above {formatINR(FREE_SHIPPING_ABOVE)}. See <Link href="/shipping">shipping</Link> and <Link href="/returns">returns</Link>.
            </li>
            {p.sizes.length > 1 && (
              <li>
                Not sure of your size? Check the <Link href="/size-guide">size guide</Link>.
              </li>
            )}
            <li>
              Questions about size, colour or styling?{" "}
              <a href={waLink(`Hi! I have a question about "${p.name}".`)} target="_blank" rel="noopener noreferrer">
                Message us on WhatsApp
              </a>
              .
            </li>
          </ul>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          description: snippet(p.description || p.name, 500),
          image: p.images.slice(0, 6).map((u) => (u.startsWith("/") ? SITE_URL + u : u)),
          sku: p.slug,
          category: p.category,
          brand: { "@type": "Brand", name: "Soot & Saaz" },
          offers: {
            "@type": "Offer",
            url: `${SITE_URL}/products/${p.slug}`,
            priceCurrency: "INR",
            price: p.price,
            availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            itemCondition: "https://schema.org/NewCondition",
          },
        })}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: p.category, item: `${SITE_URL}/products?category=${encodeURIComponent(p.category)}` },
            { "@type": "ListItem", position: 3, name: p.name },
          ],
        })}
      />

      {related.length > 0 && (
        <section className="section related">
          <h2 className="section-title">You may also like</h2>
          <div className="grid">
            {related.map((r, i) => (
              <div key={String(r._id)} data-reveal="wipe" style={{ "--d": `${(i % 4) * 90}ms` } as React.CSSProperties}>
                <ProductCard p={toCard(r)} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
