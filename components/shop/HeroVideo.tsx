"use client";

import { useEffect, useRef, useState } from "react";

const MOBILE = "(max-width: 860px)";
type Cut = { src: string; poster: string };

/**
 * Muted, looping background video with a pause button.
 * Phones get a vertical (9:16) cut, larger screens a 16:9 cut.
 * Reduced-motion users see the still poster.
 */
export default function HeroVideo({ desktop, mobile }: { desktop: Cut; mobile: Cut }) {
  const SOURCES = { desktop, mobile };
  const ref = useRef<HTMLVideoElement>(null);
  const [which, setWhich] = useState<"desktop" | "mobile" | null>(null);
  const [playing, setPlaying] = useState(true);

  // Pick the cut once we know the screen size (and switch if it changes, e.g. rotating a tablet).
  useEffect(() => {
    const mq = window.matchMedia(MOBILE);
    const pick = () => setWhich(mq.matches ? "mobile" : "desktop");
    pick();
    mq.addEventListener("change", pick);
    return () => mq.removeEventListener("change", pick);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !which) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      return;
    }
    v.load();
    v.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, [which, desktop.src, mobile.src]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const cur = which ? SOURCES[which] : null;

  return (
    <>
      {/* Server render: a picture poster so there's no blank flash before the video picks its cut. */}
      <picture className="hero-video" aria-hidden="true">
        <source media={MOBILE} srcSet={SOURCES.mobile.poster} />
        <img src={SOURCES.desktop.poster} alt="" fetchPriority="high" />
      </picture>
      {cur && (
        <video ref={ref} className="hero-video" poster={cur.poster} muted loop playsInline preload="auto" aria-hidden="true">
          <source src={cur.src} type="video/mp4" />
        </video>
      )}
      <button className="video-toggle" onClick={toggle} aria-label={playing ? "Pause background video" : "Play background video"}>
        {playing ? (
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <rect x="2" y="1" width="3.5" height="12" rx="1" fill="currentColor" />
            <rect x="8.5" y="1" width="3.5" height="12" rx="1" fill="currentColor" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M3 1.5v11l9.5-5.5z" fill="currentColor" />
          </svg>
        )}
      </button>
    </>
  );
}
