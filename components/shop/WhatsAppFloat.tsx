"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { waLink } from "@/lib/constants";
import { WhatsAppIcon } from "./Icons";

/**
 * Floating "Chat on WhatsApp" button, bottom-right on every page.
 * On a product page the message mentions that product's link, so we know what they're asking about.
 * A small hint bubble appears once the visitor scrolls past the first screen.
 */
export default function WhatsAppFloat() {
  const pathname = usePathname();
  const [href, setHref] = useState(waLink());
  const [hint, setHint] = useState(false);

  useEffect(() => {
    const onProduct = pathname.startsWith("/products/");
    const title = document.title.split(" · ")[0];
    setHref(waLink(onProduct ? `Hi Soot & Saaz! I have a question about "${title}": ${window.location.href}` : "Hi Soot & Saaz! I have a question."));
  }, [pathname]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("ss_wa_hint")) return;
    } catch {
      return;
    }
    // Wait until the first screen has been scrolled past, so the bubble never covers the hero.
    let hide = 0;
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.9) return;
      window.removeEventListener("scroll", onScroll);
      setHint(true);
      hide = window.setTimeout(() => setHint(false), 8000);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(hide);
    };
  }, []);

  const dismiss = () => {
    setHint(false);
    try {
      sessionStorage.setItem("ss_wa_hint", "1");
    } catch {
      /* ignore */
    }
  };

  // Keep the screen clear while someone is paying.
  if (pathname.startsWith("/checkout")) return null;

  return (
    <div className="wa-float">
      {hint && (
        <div className="wa-hint" role="status">
          <button type="button" className="wa-hint-x" aria-label="Close" onClick={dismiss}>
            ×
          </button>
          <strong>Need help choosing?</strong>
          <span>Ask us about size, colour or styling on WhatsApp.</span>
        </div>
      )}
      <a href={href} target="_blank" rel="noopener noreferrer" className="wa-btn" aria-label="Chat with Soot & Saaz on WhatsApp" onClick={dismiss}>
        <span className="wa-ring" aria-hidden="true" />
        <WhatsAppIcon size={28} />
        <span className="wa-label">Ask on WhatsApp</span>
      </a>
    </div>
  );
}
