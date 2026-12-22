import Link from "next/link";
import { CartProvider } from "@/components/shop/CartProvider";
import Header from "@/components/shop/Header";
import MotionEffects from "@/components/shop/MotionEffects";
import RevealObserver from "@/components/shop/RevealObserver";
import { WishlistProvider } from "@/components/shop/Wishlist";
import WhatsAppFloat from "@/components/shop/WhatsAppFloat";
import NavProgress from "@/components/shop/NavProgress";
import { InstagramIcon, SparkleIcon, WhatsAppIcon } from "@/components/shop/Icons";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_DISPLAY, waLink } from "@/lib/constants";
import { withJewellery } from "@/lib/catalog";
import { cookies } from "next/headers";
import { api } from "@/lib/api";
import type { Catalog, SiteSettings } from "@/lib/types";

export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  const jar = await cookies();
  const { settings, catalog } = await api<{ settings: SiteSettings; catalog: Catalog }>("/api/site", { cached: true });
  const { ticker } = settings;
  const customerId = jar.has("ss_customer");
  const collections = withJewellery(catalog.collections);
  return (
    <CartProvider>
      <WishlistProvider>
      <NavProgress />
      <MotionEffects />
      <div className="announce" role="region" aria-label="Offers">
        <div className="ticker" aria-hidden="true">
          {[0, 1].map((n) => (
            <div className="ticker-track" key={n}>
              {ticker.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          ))}
        </div>
        <span className="sr-only">{ticker.join(". ")}</span>
      </div>
      <RevealObserver />
      <Header collections={collections} signedIn={!!customerId} />
      <main className="main">{children}</main>

      <footer className="site-footer">
        <div className="container footer-cta" data-reveal>
          <div>
            <p className="eyebrow light">
              <SparkleIcon size={14} /> We&apos;re here to help
            </p>
            <h2>
              Got a question? <em>Just ask us.</em>
            </h2>
            <p>Size, colour, styling or an order you&apos;ve already placed: message us on WhatsApp and a real person will reply.</p>
          </div>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg">
            <WhatsAppIcon size={22} /> {WHATSAPP_DISPLAY || "Chat on WhatsApp"}
          </a>
        </div>

        <div className="container footer-grid">
          <div className="footer-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="footer-mark" src="/logo-mark-gold.png" alt="" width={194} height={361} />
            <strong className="logo">
              Soot <span>&amp;</span> Saaz
            </strong>
            <p>
              <em>Sūt</em>, the thread. <em>Sāz</em>, the adornment. Clothing and jewellery, made in small batches in Jodhpur.
            </p>
            <div className="footer-social">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <WhatsAppIcon size={18} />
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${INSTAGRAM_HANDLE}`}>
                <InstagramIcon size={18} />
              </a>
            </div>
          </div>
          {collections.map((c) => (
            <div key={c.key} className="footer-col">
              <h4>{c.label}</h4>
              {c.categories.map(({ name }) => (
                <Link key={name} href={`/products?category=${encodeURIComponent(name)}`}>
                  {name}
                </Link>
              ))}
            </div>
          ))}
          <div className="footer-col">
            <h4>Help</h4>
            <Link href="/track-order">Track your order</Link>
            <Link href="/shipping">Shipping</Link>
            <Link href="/returns">Returns &amp; refunds</Link>
            <Link href="/size-guide">Size guide</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/contact">Contact us</Link>
          </div>
          <div className="footer-col">
            <h4>About</h4>
            <Link href="/about">Our story</Link>
            <Link href="/blog">Journal</Link>
            <Link href="/account">My account</Link>
            <Link href="/wishlist">Wishlist</Link>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms of service</Link>
            <Link href="/credits">Photo credits</Link>
          </div>
        </div>
        <div className="footer-word" aria-hidden="true">
          Soot &amp; Saaz
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Soot &amp; Saaz · Made in Jodhpur</span>
          <span>Secure payments by Razorpay · UPI, cards &amp; netbanking</span>
        </div>
      </footer>
      <WhatsAppFloat />
      </WishlistProvider>
    </CartProvider>
  );
}
