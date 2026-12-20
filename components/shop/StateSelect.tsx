"use client";

import { useEffect, useId, useRef, useState } from "react";

const STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha",
  "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];
const find = (v: string) => STATES.find((s) => s.toLowerCase() === v.trim().toLowerCase());

/** "State" box: click to see a short list, or type a few letters to find it. Works with the browser's autofill. */
export default function StateSelect({ value: saved = "" }: { value?: string }) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [text, setText] = useState(saved);
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState(false);
  const [at, setAt] = useState(0);

  // Show everything until they start typing; names that start with the letters come first.
  const q = typed ? text.trim().toLowerCase() : "";
  const shown = STATES.filter((s) => s.toLowerCase().includes(q)).sort((a, b) => Number(b.toLowerCase().startsWith(q)) - Number(a.toLowerCase().startsWith(q)));

  // The form can only be sent with a real state (or the one already saved).
  useEffect(() => {
    input.current?.setCustomValidity(!text || find(text) || text === saved ? "" : "Please choose a state from the list");
  }, [text, saved]);

  // Keep the highlighted row in view, scrolling only the list, not the page.
  useEffect(() => {
    const ul = list.current;
    const li = ul?.children[at] as HTMLElement | undefined;
    if (!open || !ul || !li) return;
    if (li.offsetTop < ul.scrollTop) ul.scrollTop = li.offsetTop;
    else if (li.offsetTop + li.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = li.offsetTop + li.offsetHeight - ul.clientHeight;
  }, [at, open]);

  const show = () => {
    if (open) return;
    setTyped(false);
    setAt(Math.max(0, STATES.indexOf(find(text) ?? "")));
    setOpen(true);
  };
  const pick = (s: string) => {
    setText(s);
    setTyped(false);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) show();
      else if (shown.length) setAt((i) => (i + (e.key === "ArrowDown" ? 1 : -1) + shown.length) % shown.length);
    } else if (e.key === "Enter" && open) {
      e.preventDefault();
      if (shown[at]) pick(shown[at]);
    } else if (e.key === "Escape" && open) {
      e.stopPropagation();
      setOpen(false);
    }
  };

  return (
    <div className="state-select wide">
      <label htmlFor={id}>State</label>
      <div className="state-box">
        <input
          ref={input}
          id={id}
          name="state"
          value={text}
          placeholder="Choose or type your state"
          autoComplete="address-level1"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={open && shown[at] ? `${id}-${at}` : undefined}
          required
          onClick={show}
          onChange={(e) => {
            setText(e.target.value);
            setTyped(true);
            setAt(0);
            // Autofill also lands here, without the box being focused: no need to open the list then.
            setOpen(document.activeElement === e.target && !find(e.target.value));
          }}
          onKeyDown={onKeyDown}
          onBlur={() => {
            setOpen(false);
            const s = find(text);
            if (s) setText(s);
          }}
        />
        <svg className="state-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2.5 5l4.5 4.5L11.5 5" />
        </svg>
        {open && (
          <ul className="state-list plain" id={`${id}-list`} role="listbox" aria-label="States" ref={list} onMouseDown={(e) => e.preventDefault()}>
            {shown.map((s, i) => (
              <li key={s} id={`${id}-${i}`} role="option" aria-selected={s === text} className={i === at ? "is-at" : ""} onMouseMove={() => setAt(i)} onClick={() => pick(s)}>
                {s}
              </li>
            ))}
            {!shown.length && <li className="state-none">No state matches “{text}”</li>}
          </ul>
        )}
      </div>
    </div>
  );
}
