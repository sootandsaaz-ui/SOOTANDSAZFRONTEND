"use client";

import { useRef, useState } from "react";

/**
 * Desktop: thumbnails + large image with hover zoom.
 * Mobile: swipeable slides with dots.
 */
export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  if (!images.length) return <div className="img-placeholder big">{name[0]}</div>;

  const alt = (i: number) => (i === 0 ? name : `${name}, view ${i + 1}`);

  const show = (i: number) => {
    setIndex(i);
    const t = trackRef.current;
    if (t) t.scrollTo({ left: t.clientWidth * i, behavior: "smooth" });
  };

  return (
    <div className={images.length > 1 ? "pgallery has-thumbs" : "pgallery"}>
      {images.length > 1 && (
        <div className="pthumbs" role="tablist" aria-label="Product photos">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show photo ${i + 1}`}
              className={i === index ? "pthumb is-active" : "pthumb"}
              onClick={() => show(i)}
              onMouseEnter={() => setIndex(i)}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}

      <div className="pmain">
        {/* Desktop main image with zoom */}
        <div
          className={zoom ? "pzoom is-zoomed" : "pzoom"}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
          }}
          onMouseLeave={() => setZoom(null)}
        >
          {images.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={alt(i)}
              className={i === index ? "is-current" : ""}
              style={zoom && i === index ? { transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
              loading={i === 0 ? "eager" : "lazy"}
            />
          ))}
          {images.length > 1 && (
            <span className="pcount">
              {index + 1} / {images.length}
            </span>
          )}
        </div>

        {/* Mobile swipe track */}
        <div
          className="ptrack"
          ref={trackRef}
          onScroll={(e) => {
            const t = e.currentTarget;
            const i = Math.round(t.scrollLeft / t.clientWidth);
            if (i !== index) setIndex(i);
          }}
        >
          {images.map((src, i) => (
            <img key={src} src={src} alt={alt(i)} loading={i === 0 ? "eager" : "lazy"} />
          ))}
        </div>
        {images.length > 1 && (
          <div className="pdots">
            {images.map((src, i) => (
              <button key={src} type="button" aria-label={`Photo ${i + 1}`} className={i === index ? "is-active" : ""} onClick={() => show(i)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
