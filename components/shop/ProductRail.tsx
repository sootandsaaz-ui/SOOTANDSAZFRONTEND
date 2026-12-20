"use client";

import { useRef } from "react";
import ProductCard, { type CardProduct } from "./ProductCard";

/** Horizontally scrolling row of product cards with prev/next buttons (swipe on touch). */
export default function ProductRail({ products, label }: { products: CardProduct[]; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <div className="rail-wrap">
      <div className="rail" ref={ref} role="region" aria-label={label} tabIndex={0}>
        {products.map((p) => (
          <div className="rail-item" key={p.slug}>
            <ProductCard p={p} />
          </div>
        ))}
      </div>
      <button className="rail-btn prev" onClick={() => go(-1)} aria-label="Previous">
        ‹
      </button>
      <button className="rail-btn next" onClick={() => go(1)} aria-label="Next">
        ›
      </button>
    </div>
  );
}
