"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export interface MenuGroup {
  title?: string;
  options: { label: string; href: string; active: boolean }[];
}

/** White pill that opens a small menu of links (used for "Sort by" and "Filter"). Choices live in the URL, so results stay shareable. */
export default function PillMenu({ label, count, groups, clearHref, closeOnPick }: { label: string; count?: number; groups: MenuGroup[]; clearHref?: string; closeOnPick?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="pill-menu" ref={box}>
      <button type="button" className="pill-btn" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {label}
        {!!count && <span className="pill-count">{count}</span>}
      </button>
      {open && (
        <div className="pill-panel">
          {groups.map((g, i) => (
            <div key={g.title ?? i} className="pill-group">
              {g.title && <strong>{g.title}</strong>}
              {g.options.map((o) => (
                <Link key={o.label} href={o.href} scroll={false} className={o.active ? "is-active" : ""} aria-current={o.active ? "true" : undefined} onClick={() => closeOnPick && setOpen(false)}>
                  {o.label}
                </Link>
              ))}
            </div>
          ))}
          {clearHref && !!count && (
            <Link href={clearHref} scroll={false} className="pill-clear" onClick={() => setOpen(false)}>
              Clear filters
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
