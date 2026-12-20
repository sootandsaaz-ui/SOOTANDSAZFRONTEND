"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Page-wide scroll effects, in one rAF-throttled scroll listener:
 *  - the thin progress bar at the top of the page (--progress on <html>)
 *  - gentle parallax: any element with data-parallax="0.12" drifts at that fraction of scroll speed
 *  - square photos tilt slightly towards the mouse (--rx / --ry, used by the CSS)
 * Skipped entirely for visitors who prefer reduced motion.
 */
export default function MotionEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    let els: HTMLElement[] = [];
    let raf = 0;

    const collect = () => {
      els = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    };

    const update = () => {
      raf = 0;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--progress", String(max > 0 ? window.scrollY / max : 0));
      const vh = window.innerHeight;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const speed = Number(el.dataset.parallax) || 0.1;
        const offset = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.setProperty("--py", `${offset.toFixed(1)}px`);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // 3D tilt: one listener for the whole page, only for real mice.
    const TILT = ".style-tile, .card-img, .jewel-frame, .insta-tile, .lost-tile";
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>(TILT);
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 9).toFixed(1)}deg`);
      el.style.setProperty("--rx", `${((0.5 - (e.clientY - r.top) / r.height) * 9).toFixed(1)}deg`);
    };
    if (mouse) document.addEventListener("pointermove", onMove, { passive: true });

    collect();
    update();
    const t = window.setTimeout(() => {
      collect();
      update();
    }, 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.clearTimeout(t);
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return <div className="scroll-progress" aria-hidden="true" />;
}
