import Link from "next/link";
import BannerCarousel from "@/components/shop/BannerCarousel";
import CategoryRail from "@/components/shop/CategoryRail";
import HeroVideo from "@/components/shop/HeroVideo";
import { ArrowIcon, BagIcon, GemIcon, HandIcon, InstagramIcon, ShieldIcon, SparkleIcon, TruckIcon, WhatsAppIcon } from "@/components/shop/Icons";
import ProductCard, { toCard } from "@/components/shop/ProductCard";
import ProductRail from "@/components/shop/ProductRail";
import ReelsRail from "@/components/shop/ReelsRail";
import WhatsAppContactForm from "@/components/shop/WhatsAppContactForm";
import { FREE_SHIPPING_ABOVE, INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_DISPLAY, waLink } from "@/lib/constants";
import { jewelleryOf } from "@/lib/catalog";
import { connection } from "next/server";
import { api } from "@/lib/api";
import type { Catalog, Product, SiteSettings } from "@/lib/types";
import { formatINR } from "@/lib/format";

type HomeData = { spotlight: (Product & { description: string }) | null; latest: Product[]; bestsellers: Product[]; jewellery: Product[] };

/** If the backend is unreachable the page still renders, just without product rows. */
async function loadProducts() {
  try {
    const d = await api<HomeData>("/api/home", { cached: true });
    return { spotlight: d.spotlight, latest: d.latest.map(toCard), bestsellers: d.bestsellers.map(toCard), jewellery: d.jewellery.map(toCard) };
  } catch (e) {
    console.error("Home: could not load products", e);
    return { spotlight: null, latest: [], bestsellers: [], jewellery: [] };
  }
}

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/**
 * Hero headline: each word rises in on its own, one after another.
 * "*word*" in the admin text becomes the italic gold accent.
 */
function Words({ text, start }: { text: string; start: number }) {
  let i = start;
  return (
    <>
      {text.split(/\*([^*]+)\*/).map((part, n) =>
        part
          .split(/\s+/)
          .filter(Boolean)
          .map((w) => {
            const delay = 180 + i++ * 90;
            const word = (
              <span className="word">
                <span style={d(delay)}>{w}</span>
              </span>
            );
            // A real space after each word (not a margin), so wrapped lines start flush left.
            return (
              <span key={`${n}-${i}`}>
                {n % 2 ? <em>{word}</em> : word}{" "}
              </span>
            );
          }),
      )}
    </>
  );
}
const wordCount = (s: string) => s.replace(/\*/g, "").split(/\s+/).filter(Boolean).length;

const MARQUEE = ["Kurtis", "Co-ord sets", "Necklaces", "Festive suits", "Bangles", "Patchwork tops", "Rings", "Jhumkas", "Shirts"];

const INSTA_TILES = [
  "/images/products/indigo-scallop-top-5.jpg",
  "/images/products/reels/laila-coord-set-1.jpg",
  "/images/cat-bangles.jpg",
  "/images/products/reels/kurti-indigo-floral-1.jpg",
  "/images/cat-necklaces.jpg",
  "/images/products/reels/festive-sage-vneck-1.jpg",
];

const STEPS = [
  { icon: <GemIcon size={26} />, title: "Pick your piece", text: "Choose your size and add it to your cart. Not sure? The size guide helps." },
  { icon: <ShieldIcon size={26} />, title: "Pay securely", text: "UPI, cards, netbanking or wallets, through Razorpay." },
  { icon: <TruckIcon size={26} />, title: "We pack & ship", text: "Packed with care in Jodhpur and sent to your door. Track it any time." },
];

export default async function Home() {
  await connection(); // built per visit, so building the site never needs the backend
  const [{ spotlight, latest, bestsellers, jewellery }, site] = await Promise.all([loadProducts(), api<{ settings: SiteSettings; catalog: Catalog }>("/api/site", { cached: true })]);
  const { catalog } = site;
  const { hero, reels, banners } = site.settings;
  const clothing = catalog.collections.find((c) => c.key === "clothing")?.categories ?? catalog.categories.filter((c) => c.collection === "clothing");
  const jewels = jewelleryOf(catalog.collections);
  const [j1, j2, j3] = jewels.categories;

  return (
    <>
      {/* ── Hero: copy + square video with floating jewellery ── */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="blob blob-1" />
          <span className="blob blob-2" />
        </div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow anim-up" style={d(60)}>
              <SparkleIcon size={14} /> {hero.eyebrow}
            </p>
            <h1 className="hero-title">
              <span className="line">
                <Words text={hero.line1} start={0} />
              </span>
              <span className="line">
                <Words text={hero.line2} start={wordCount(hero.line1)} />
              </span>
            </h1>
            <p className="hero-lead anim-up" style={d(700)}>
              {hero.lead} Finished with handpicked necklaces, bangles and rings.
            </p>
            <div className="hero-ctas anim-up" style={d(850)}>
              <Link href="/products?collection=clothing" className="btn btn-lg">
                Shop clothing <ArrowIcon />
              </Link>
              <Link href="/products?collection=jewellery" className="btn btn-lg btn-gold-outline">
                <GemIcon size={18} /> Shop jewellery
              </Link>
            </div>
            <a href={waLink("Hi Soot & Saaz! I have a question.")} target="_blank" rel="noopener noreferrer" className="hero-wa anim-up" style={d(1000)}>
              <span className="hero-wa-icon">
                <WhatsAppIcon size={20} />
              </span>
              <span>
                <strong>Questions?</strong> Ask us on WhatsApp
              </span>
              <ArrowIcon size={16} />
            </a>
          </div>

          <div className="hero-art">
            <div className="hero-arch anim-reveal">
              <HeroVideo desktop={{ src: hero.videoDesktop, poster: hero.posterDesktop }} mobile={{ src: hero.videoMobile, poster: hero.posterMobile }} />
            </div>
            <svg className="hero-orbit" viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id="orbit" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text>
                <textPath href="#orbit" textLength={484}>
                  Handmade in Jodhpur ✦ Small batches ✦
                </textPath>
              </text>
            </svg>
            {[j1, j2, j3].filter(Boolean).map((c, i) => (
              <Link key={c.name} href={`/products?category=${encodeURIComponent(c.name)}`} className={`float-card fc-${i + 1}`} style={d(1100 + i * 180)}>
                <img src={c.image} alt="" />
                <span>{c.name}</span>
              </Link>
            ))}
            <span className="spark s1" aria-hidden="true">
              <SparkleIcon size={22} />
            </span>
            <span className="spark s2" aria-hidden="true">
              <SparkleIcon size={16} />
            </span>
            <span className="spark s3" aria-hidden="true">
              <SparkleIcon size={12} />
            </span>
          </div>
        </div>
      </section>

      {/* ── Scrolling category marquee ── */}
      <section className="marquee" aria-label="What we make">
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((n) => (
            <div className="marquee-group" key={n}>
              {MARQUEE.map((w) => (
                <span key={w}>
                  {w} <SparkleIcon size={18} />
                </span>
              ))}
            </div>
          ))}
        </div>
        <span className="sr-only">{MARQUEE.join(", ")}</span>
      </section>

      {/* ── Shop clothing by style ── */}
      {clothing.length > 0 && (
        <section id="shop-by-style" className="container section">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">The wardrobe</p>
              <h2 className="section-title">
                Shop <em>clothing</em>
              </h2>
            </div>
            <Link href="/products?collection=clothing" className="see-all">
              All clothing <ArrowIcon />
            </Link>
          </div>
          <CategoryRail categories={clothing} label="Clothing categories" />
        </section>
      )}

      {/* ── New drop spotlight ── */}
      {spotlight && (
        <section id="new-drop" className="container section spotlight">
          <div className="spot-media">
            <Link href={`/products/${spotlight.slug}`} className="spot-main" data-reveal="wipe">
              <img src={spotlight.images[0]} alt={spotlight.name} loading="lazy" />
            </Link>
            <div className="spot-side">
              {spotlight.images.slice(1, 3).map((src, i) => (
                <Link key={src} href={`/products/${spotlight.slug}`} data-reveal="wipe" style={d(150 + i * 120)}>
                  <img src={src} alt="" loading="lazy" />
                </Link>
              ))}
            </div>
          </div>
          <div className="spot-copy" data-reveal="right">
            <p className="eyebrow">New drop · {spotlight.category}</p>
            <h2>{spotlight.name}</h2>
            <p className="spot-price">
              {formatINR(spotlight.price)}
              {!!spotlight.mrp && spotlight.mrp > spotlight.price && <s>{formatINR(spotlight.mrp)}</s>}
            </p>
            <p className="spot-desc">{spotlight.description.split(/\n\s*\n/)[0]}</p>
            {spotlight.sizes.length > 0 && (
              <div className="spot-sizes">
                {spotlight.sizes.map((sz) => (
                  <span key={sz}>{sz}</span>
                ))}
              </div>
            )}
            <div className="row">
              <Link href={`/products/${spotlight.slug}`} className="btn btn-lg">
                Shop the look <ArrowIcon />
              </Link>
              <a href={waLink(`Hi! I have a question about "${spotlight.name}".`)} target="_blank" rel="noopener noreferrer" className="btn btn-lg btn-wa-outline">
                <WhatsAppIcon size={18} /> Ask a question
              </a>
            </div>
          </div>
        </section>
      )}

      {/* ── New arrivals rail ── */}
      {latest.length > 0 && (
        <section className="container section">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">Fresh off the loom</p>
              <h2 className="section-title">
                New <em>arrivals</em>
              </h2>
            </div>
            <Link href="/products" className="see-all">
              Shop new arrivals <ArrowIcon />
            </Link>
          </div>
          <div data-reveal>
            <ProductRail products={latest} label="New arrivals" />
          </div>
        </section>
      )}

      {/* ── The jewellery box ── */}
      <section className="jewel" id="jewellery">
        <div className="jewel-glow" aria-hidden="true" />
        <div className="container jewel-grid">
          <div className="jewel-copy" data-reveal="left">
            <p className="eyebrow light">
              <SparkleIcon size={14} /> The finishing touch
            </p>
            <h2>
              The <em>jewellery</em> box
            </h2>
            <p>{jewels.blurb.replace(/\.$/, "")}. Handpicked to sit beside our kurtis and festive sets, from everyday studs to statement chokers.</p>
            <div className="row">
              <Link href="/products?collection=jewellery" className="btn btn-lg btn-gold">
                Shop jewellery <ArrowIcon />
              </Link>
            </div>
          </div>
          <div className="jewel-tiles">
            {jewels.categories.map(({ name, image }, i) => (
              <Link key={name} href={`/products?category=${encodeURIComponent(name)}`} className="jewel-tile" data-reveal="wipe" style={d(i * 120)}>
                <span className="jewel-frame">
                  {image ? <img src={image} alt="" loading="lazy" /> : <span className="style-blank">{name[0]}</span>}
                  <span className="shine" aria-hidden="true" />
                </span>
                <span className="jewel-ring" aria-hidden="true" />
                <span className="jewel-name">
                  {name} <ArrowIcon size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
        {jewellery.length > 0 && (
          <div className="container jewel-rail" data-reveal>
            <ProductRail products={jewellery} label="Jewellery" />
          </div>
        )}
      </section>

      {/* ── Reels (open on Instagram) ── */}
      {reels.length > 0 && (
        <section id="reels" className="container section">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">Straight from {INSTAGRAM_HANDLE}</p>
              <h2 className="section-title">
                Watch our <em>reels</em>
              </h2>
            </div>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="see-all">
              More on Instagram <ArrowIcon />
            </a>
          </div>
          <div data-reveal>
            <ReelsRail reels={reels} />
          </div>
        </section>
      )}

      {/* ── Promo banners (edited in Admin → Storefront) ── */}
      {banners.length > 0 && (
        <section className="container section" data-reveal>
          <BannerCarousel banners={banners} />
        </section>
      )}

      {/* ── Bestsellers grid ── */}
      {bestsellers.length > 0 && (
        <section className="container section">
          <div className="section-head center" data-reveal>
            <p className="eyebrow">Most loved</p>
            <h2 className="section-title">Bestsellers</h2>
          </div>
          <div className="grid">
            {bestsellers.map((p, i) => (
              <div key={p.slug} data-reveal="wipe" style={d((i % 4) * 90)}>
                <ProductCard p={p} />
              </div>
            ))}
          </div>
          <div className="center-cta" data-reveal>
            <Link href="/products" className="btn btn-ghost">
              Shop all bestsellers
            </Link>
          </div>
        </section>
      )}

      {/* ── How it works ── */}
      <section className="container section how">
        <div className="section-head center" data-reveal>
          <p className="eyebrow">
            <BagIcon size={14} /> Simple &amp; secure
          </p>
          <h2 className="section-title">
            From cart to doorstep in <em>3 steps</em>
          </h2>
        </div>
        <ol className="steps" data-reveal>
          {STEPS.map((s, i) => (
            <li key={s.title} className="step" style={d(200 + i * 250)}>
              <span className="step-num">{i + 1}</span>
              <span className="step-icon">{s.icon}</span>
              <strong>{s.title}</strong>
              <span>{s.text}</span>
            </li>
          ))}
        </ol>
        <div className="center-cta" data-reveal>
          <Link href="/products" className="btn btn-lg">
            Start shopping <ArrowIcon />
          </Link>
        </div>
      </section>

      {/* ── Story ── */}
      <section className="story">
        <div className="container story-grid">
          <div className="story-media" data-reveal="wipe">
            <span className="story-frame">
              <img src="/images/story.jpg" alt="Patchwork kantha top and headscarf, photographed under a scalloped arch" loading="lazy" />
            </span>
            <img src="/images/craft.jpg" alt="" aria-hidden="true" className="story-inset" loading="lazy" data-parallax="0.08" />
          </div>
          <div data-reveal="right">
            <p className="eyebrow">Our name</p>
            <h2>
              <em>Sūt</em> is the thread. <em>Sāz</em> is the adornment.
            </h2>
            <p>
              Soot &amp; Saaz began in Jodhpur with a simple idea: everyday clothes should feel as special as festive ones. Our kurtis are
              cut from block-printed cottons, every Rangrez top is pieced together by hand, and our jewellery is chosen to finish the look.
            </p>
            <p>We work in small batches, so pieces sell out. When they&apos;re gone, they&apos;re gone.</p>
            <Link href="/about" className="btn btn-light">
              Read our story
            </Link>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="container section contact" id="contact">
        <div className="contact-copy" data-reveal="left">
          <p className="eyebrow">Contact</p>
          <h2>
            Let&apos;s <em>talk</em> style
          </h2>
          <p className="muted">Questions about size, colour, a gift or an order you&apos;ve placed? Message us. A real person from our Jodhpur studio replies.</p>
          <ul className="contact-cards plain">
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="contact-card is-wa">
                <span className="contact-icon">
                  <WhatsAppIcon size={22} />
                </span>
                <span>
                  <strong>WhatsApp</strong>
                  <span>{WHATSAPP_DISPLAY || "Sizes, colours & styling help"}</span>
                </span>
                <ArrowIcon size={16} />
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="contact-card">
                <span className="contact-icon">
                  <InstagramIcon size={22} />
                </span>
                <span>
                  <strong>Instagram</strong>
                  <span>{INSTAGRAM_HANDLE} · new drops first</span>
                </span>
                <ArrowIcon size={16} />
              </a>
            </li>
          </ul>
        </div>
        <div className="contact-form card-box" data-reveal="right">
          <h3>Send us a message</h3>
          <WhatsAppContactForm />
        </div>
      </section>

      {/* ── Instagram: square photos sliding past ── */}
      <section className="section">
        <div className="section-head center" data-reveal>
          <p className="eyebrow">{INSTAGRAM_HANDLE}</p>
          <h2 className="section-title">Follow us on Instagram</h2>
        </div>
        <div className="photo-strip">
          <div className="photo-track">
            {[0, 1].map((n) => (
              <div key={n} className="photo-group" aria-hidden={n ? true : undefined}>
                {INSTA_TILES.map((src) => (
                  <a
                    key={src}
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="insta-tile"
                    aria-label={`See more on Instagram, ${INSTAGRAM_HANDLE}`}
                    tabIndex={n ? -1 : undefined}
                  >
                    <img src={src} alt="" />
                    <span className="insta-over">
                      <InstagramIcon size={28} />
                    </span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Perks ── */}
      <section className="perks">
        <div className="container perks-grid">
          <div data-reveal style={d(0)}>
            <HandIcon size={30} />
            <strong>Handcrafted</strong>
            <span>By Indian artisans, in small batches</span>
          </div>
          <div data-reveal style={d(100)}>
            <TruckIcon size={30} />
            <strong>Free shipping</strong>
            <span>On orders above {formatINR(FREE_SHIPPING_ABOVE)}</span>
          </div>
          <div data-reveal style={d(200)}>
            <ShieldIcon size={30} />
            <strong>Secure payment</strong>
            <span>UPI, cards &amp; netbanking via Razorpay</span>
          </div>
          <div data-reveal style={d(300)}>
            <WhatsAppIcon size={30} />
            <strong>Questions?</strong>
            <span>Ask us on WhatsApp about size &amp; styling</span>
          </div>
        </div>
      </section>
    </>
  );
}
