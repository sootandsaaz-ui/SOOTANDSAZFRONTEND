"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Banner } from "@/lib/types";

/** Promotional banners: swipe/scroll-snap slides, auto-advance every 6 s (paused on hover / reduced motion). */
export default function BannerCarousel({ banners }: { banners: Banner[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  // Wide photos fill the whole banner; tall ones sit beside the text so nobody's face is cropped.
  const [wide, setWide] = useState<Record<string, boolean>>({});
  const [paused, setPaused] = useState(false);

  const go = (i: number) => {
    const t = track.current;
    if (!t) return;
    const n = (i + banners.length) % banners.length;
    t.scrollTo({ left: t.clientWidth * n, behavior: "smooth" });
  };

  useEffect(() => {
    if (banners.length < 2 || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => go(index + 1), 6000);
    return () => window.clearInterval(t);
  });

  const measure = (src: string, img: HTMLImageElement | null) => {
    if (!img?.naturalWidth) return;
    const isWide = img.naturalWidth > img.naturalHeight * 1.5;
    if (!!wide[src] !== isWide) setWide((w) => ({ ...w, [src]: isWide }));
  };

  return (
    <div className="banners" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div
        className="banner-track"
        ref={track}
        onScroll={(e) => {
          const t = e.currentTarget;
          const i = Math.round(t.scrollLeft / t.clientWidth);
          if (i !== index) setIndex(i);
        }}
      >
        {banners.map((b, i) => (
          <Link key={b.image + i} href={b.href} className={wide[b.image] ? "banner is-wide" : "banner"} aria-roledescription="slide" aria-label={`${i + 1} of ${banners.length}: ${b.title}`}>
            <picture>
              {b.mobileImage && <source media="(max-width: 640px)" srcSet={b.mobileImage} />}
              <img src={b.image} alt="" loading="lazy" ref={(el) => measure(b.image, el)} onLoad={(e) => measure(b.image, e.currentTarget)} />
            </picture>
            <span className="banner-copy">
              {b.eyebrow && <span className="eyebrow light">{b.eyebrow}</span>}
              {b.title && <strong>{b.title}</strong>}
              {b.text && <span className="banner-text">{b.text}</span>}
              <span className="btn btn-white">{b.cta}</span>
            </span>
          </Link>
        ))}
      </div>
      {banners.length > 1 && (
        <div className="banner-dots">
          {banners.map((_, i) => (
            <button key={i} type="button" className={i === index ? "is-active" : ""} aria-label={`Show banner ${i + 1}`} onClick={() => go(i)} />
          ))}
        </div>
      )}
    </div>
  );
}
