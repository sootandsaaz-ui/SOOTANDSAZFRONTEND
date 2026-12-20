"use client";

import { useEffect, useRef } from "react";
import { INSTAGRAM_URL } from "@/lib/constants";
import type { Reel } from "@/lib/types";
import { InstagramIcon } from "./Icons";

/** The reel's own Instagram post if its link was added in the admin, else the store's reels page. */
const instagramLink = (href: string) => (/^https:\/\/(www\.)?instagram\.com\//i.test(href) ? href : `${INSTAGRAM_URL}reels/`);

/**
 * Row of vertical reels; clicking one opens it on Instagram. Each video only loads and plays while it's on screen
 * (muted, looping), so a phone isn't downloading six videos at once.
 */
export default function ReelsRail({ reels }: { reels: Reel[] }) {
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const videos = Array.from(rail.querySelectorAll("video"));
    if (reduced || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) {
            if (v.preload !== "auto") v.preload = "auto";
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        }
      },
      { threshold: 0.5 },
    );
    videos.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  const go = (dir: 1 | -1) => {
    const el = railRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="rail-wrap">
      <div className="reels" ref={railRef}>
        {reels.map((r) => (
          <a key={r.video} href={instagramLink(r.href)} target="_blank" rel="noopener noreferrer" className="reel">
            <video src={r.video} poster={r.poster || undefined} muted loop playsInline preload="none" aria-label={r.title} />
            <span className="reel-badge" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12">
                <path d="M3 1.8v8.4L10 6z" fill="currentColor" />
              </svg>
              Reel
            </span>
            <span className="reel-copy">
              <strong>{r.title}</strong>
              <span>{r.caption}</span>
              <span className="reel-cta">
                <InstagramIcon size={14} /> Watch on Instagram
              </span>
            </span>
          </a>
        ))}
      </div>
      <button className="rail-btn prev" onClick={() => go(-1)} aria-label="Previous reels">
        ‹
      </button>
      <button className="rail-btn next" onClick={() => go(1)} aria-label="Next reels">
        ›
      </button>
    </div>
  );
}
