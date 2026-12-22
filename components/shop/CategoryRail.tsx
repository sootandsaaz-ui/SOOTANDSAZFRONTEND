"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowIcon } from "./Icons";

/** One sliding row of category tiles, shaped like the product cards: four on a computer, two and a bit on a phone (swipe). */
export default function CategoryRail({ categories, label }: { categories: { name: string; image: string }[]; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.5, behavior: "smooth" });
  };

  return (
    <div className="rail-wrap">
      <div className="styles" ref={ref} role="region" aria-label={label} tabIndex={0}>
        {categories.map(({ name, image }, i) => (
          <Link
            key={name}
            href={`/products?category=${encodeURIComponent(name)}`}
            className="style-tile"
            data-reveal="wipe"
            style={{ "--d": `${(i % 4) * 90}ms` } as React.CSSProperties}
          >
            <span className="style-photo">{image ? <img src={image} alt={name} loading="lazy" /> : <span className="style-blank">{name[0]}</span>}</span>
            <span className="style-name">
              {name} <ArrowIcon size={16} />
            </span>
          </Link>
        ))}
      </div>
      {categories.length > 4 && (
        <>
          <button className="rail-btn prev" onClick={() => go(-1)} aria-label="Previous">
            ‹
          </button>
          <button className="rail-btn next" onClick={() => go(1)} aria-label="Next">
            ›
          </button>
        </>
      )}
    </div>
  );
}
