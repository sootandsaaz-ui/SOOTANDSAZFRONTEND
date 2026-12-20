import Link from "next/link";

const TILES = [
  ["Clothing", "/products?collection=clothing", "/images/collection-clothing.jpg"],
  ["Jewellery", "/products?collection=jewellery", "/images/collection-jewellery.jpg"],
  ["New in", "/products?sort=new", "/images/cat-tops.jpg"],
  ["Our story", "/about", "/images/story.jpg"],
] as const;

/** Shown for any address that doesn't exist: a search box and ways into the shop, instead of a dead end. */
export default function LostPage() {
  return (
    <div className="container lost">
      <p className="eyebrow">Let&apos;s get you back on track</p>
      <h1>Find something lovely</h1>
      <p className="muted">That link has moved, but everything in the shop is right here.</p>
      <form action="/products" className="lost-search" role="search">
        <input type="search" name="q" placeholder="Search kurtis, sets, jhumkas…" aria-label="Search the shop" required />
        <button className="btn">Search</button>
      </form>
      <div className="lost-tiles">
        {TILES.map(([label, href, image], i) => (
          <Link key={href} href={href} className="lost-tile" data-reveal="wipe" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
            <img src={image} alt="" />
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
