import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/shop/InfoPage";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/constants";

export const metadata: Metadata = { title: "Our story: handmade in Jodhpur", description: "Soot & Saaz makes hand block-printed kurtis, co-ord sets and festive wear, with handpicked jewellery, in small batches in Jodhpur, Rajasthan.", alternates: { canonical: "/about" } };

const PHOTOS = ["/images/craft.jpg", "/images/products/patchwork-kantha-top-1.jpg", "/images/products/indigo-scallop-top-5.jpg"];

export default function AboutPage() {
  return (
    <InfoPage path="/about" title="Our story" lead="Sūt is the thread. Sāz is the adornment. We make both, in small batches, in Jodhpur." image="/images/story.jpg">
      <h2>Thread and adornment</h2>
      <p>
        Soot &amp; Saaz began in Jodhpur with a simple idea: everyday clothes should feel as special as festive ones. Our kurtis are cut from
        block-printed cottons, every Rangrez top is pieced together by hand, and our jewellery is chosen to finish the look.
      </p>
      <div className="about-grid">
        {PHOTOS.map((src, i) => (
          <span key={src} data-reveal="wipe" style={{ "--d": `${i * 140}ms` } as React.CSSProperties}>
            <img src={src} alt="" loading="lazy" />
          </span>
        ))}
      </div>
      <h2>Small batches</h2>
      <p>We make a few of each piece, not thousands. Small variations in weave, print or finish are part of the character of something made by hand. When a batch is gone, it&apos;s gone.</p>
      <h2>Come and see</h2>
      <p>
        New drops land first on Instagram at{" "}
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          {INSTAGRAM_HANDLE}
        </a>
        .
      </p>
      <div className="row">
        <Link href="/products?collection=clothing" className="btn btn-lg">
          Shop clothing
        </Link>
        <Link href="/products?collection=jewellery" className="btn btn-lg btn-gold-outline">
          Shop jewellery
        </Link>
      </div>
    </InfoPage>
  );
}
