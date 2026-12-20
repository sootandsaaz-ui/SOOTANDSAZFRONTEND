"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades/slides elements in as they scroll into view.
 * Mark any element with `data-reveal` (optionally `data-reveal="left" | "right" | "zoom"`
 * and `style={{ "--d": "120ms" }}` for a stagger delay). Without JS, everything is simply visible.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js-reveal");

    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            el.classList.add("is-visible");
            io.unobserve(el);
            // Once it has appeared, drop the reveal styles so the element's own hover transitions
            // run at normal speed (without the stagger delay).
            const done = (ev: TransitionEvent) => {
              if (ev.target !== el || ev.propertyName !== "opacity") return;
              el.removeEventListener("transitionend", done);
              el.removeAttribute("data-reveal");
              el.style.removeProperty("--d");
            };
            el.addEventListener("transitionend", done);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const scan = () => document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => io.observe(el));
    scan();
    // Pick up content streamed in after the first paint.
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
