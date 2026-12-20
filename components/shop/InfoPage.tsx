import Link from "next/link";

const PAGES = [
  ["/about", "Our story"],
  ["/contact", "Contact"],
  ["/track-order", "Track your order"],
  ["/shipping", "Shipping"],
  ["/returns", "Returns & refunds"],
  ["/size-guide", "Size guide"],
  ["/faq", "FAQ"],
  ["/privacy", "Privacy policy"],
  ["/terms", "Terms of service"],
] as const;

/** Shared frame for the help and policy pages: banner with a square photo, side menu, then the text. */
export default function InfoPage({ path, title, lead, image, children }: { path: (typeof PAGES)[number][0]; title: string; lead: string; image: string; children: React.ReactNode }) {
  return (
    <>
      <div className="shop-hero info-hero">
        <div className="container">
          <div>
            <nav className="crumbs">
              <Link href="/">Home</Link> / {title}
            </nav>
            <h1 className="anim-up">{title}</h1>
            <p className="anim-up" style={{ "--d": "120ms" } as React.CSSProperties}>
              {lead}
            </p>
          </div>
          <div className="info-art">
            <span>
              <img src={image} alt="" />
            </span>
          </div>
        </div>
      </div>
      <div className="container page-pad info">
        <nav className="info-nav" aria-label="Help pages">
          {PAGES.map(([href, label]) => (
            <Link key={href} href={href} className={href === path ? "is-active" : ""} aria-current={href === path ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="info-body">{children}</div>
      </div>
    </>
  );
}
