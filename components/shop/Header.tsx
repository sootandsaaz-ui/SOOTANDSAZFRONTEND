"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CatalogCollection } from "@/lib/types";
import { INSTAGRAM_URL, waLink } from "@/lib/constants";
import { useCart } from "./CartProvider";
import { BagIcon, CloseIcon, InstagramIcon, MenuIcon, WhatsAppIcon } from "./Icons";
import { HeartIcon, useWishlist } from "./Wishlist";

const cat = (c: string) => `/products?category=${encodeURIComponent(c)}`;

export default function Header({ collections, signedIn }: { collections: CatalogCollection[]; signedIn: boolean }) {
  const { count } = useCart();
  const saved = useWishlist().slugs.length;
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [picked, setPicked] = useState(""); // dropdown to keep shut after a link in it was clicked
  const [scrolled, setScrolled] = useState(false);
  const [bump, setBump] = useState(false);
  const pathname = usePathname();

  // Compact, shadowed header once you scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Little bounce on the bag whenever something is added.
  useEffect(() => {
    if (!count) return;
    setBump(true);
    const t = window.setTimeout(() => setBump(false), 600);
    return () => window.clearTimeout(t);
  }, [count]);

  // Close the mobile menu after navigating, and stop the page scrolling behind it.
  useEffect(() => {
    setOpen(false);
    setSearching(false);
  }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setSearching(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={scrolled ? "site-header is-scrolled" : "site-header"} onClick={(e) => (e.target as HTMLElement).closest("a") && setSearching(false)}>
        <div className="container wide header-row">
          <div className="header-left">
          <button className="icon-btn menu-btn" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
            <MenuIcon />
          </button>

          <nav className="nav" aria-label="Main">
            <Link href="/products">Shop</Link>
            {collections.map((c) => (
              <div
                key={c.key}
                className={picked === c.key ? "nav-item is-closed" : "nav-item"}
                onClick={(e) => {
                  const link = (e.target as HTMLElement).closest("a");
                  if (!link) return;
                  link.blur(); // otherwise focus keeps the menu open
                  setPicked(c.key);
                }}
                onMouseLeave={() => setPicked("")}
                onFocus={() => setPicked("")}
              >
                <Link href={`/products?collection=${c.key}`}>{c.label}</Link>
                {c.categories.length > 0 && (
                  <div className="nav-menu">
                    {c.categories.map(({ name, image }) => (
                      <Link key={name} href={cat(name)} className="nav-menu-link">
                        {image ? <img src={image} alt="" loading="lazy" /> : <span className="nav-menu-blank">{name[0]}</span>}
                        <span>{name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link href="/blog" className="hide-md">
              Journal
            </Link>
            <Link href="/about" className="hide-md">
              About
            </Link>
            <Link href="/contact" className="hide-md">
              Contact
            </Link>
          </nav>
          </div>

          <Link href="/" className="logo logo-mark" aria-label="Soot & Saaz home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <span className="logo-word">Soot</span>
            <img src="/logo-mark.png" alt="" width={194} height={361} />
            <span className="logo-word">Saaz</span>
          </Link>

          <div className="header-actions">
            <Link href={signedIn ? "/account" : "/account/login"} className="text-link hide-sm">
              {signedIn ? "Account" : "Log in"}
            </Link>
            <Link href="/wishlist" className="text-link hide-sm">
              Wishlist ({saved})
            </Link>
            <Link href="/cart" className={bump ? "text-link cart-link hide-sm is-bump" : "text-link cart-link hide-sm"}>
              Bag ({count})
            </Link>
            <button type="button" className="icon-btn" aria-label="Search" aria-expanded={searching} onClick={() => setSearching((v) => !v)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16l4.5 4.5" />
              </svg>
            </button>
            <Link href="/cart" className={bump ? "icon-btn cart-link only-sm is-bump" : "icon-btn cart-link only-sm"} aria-label={`Bag, ${count} item${count === 1 ? "" : "s"}`}>
              <BagIcon />
              {count > 0 && <span className="badge">{count}</span>}
            </Link>
          </div>
        </div>
        {searching && (
          <div className="search-bar">
            <form action="/products" role="search" className="container wide">
              <input type="search" name="q" placeholder="Search kurtis, sets, jhumkas…" aria-label="Search the shop" autoFocus required />
              <button className="btn">Search</button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile drawer (outside the header: its backdrop-filter would trap position: fixed) */}
      <div className={open ? "drawer-backdrop is-open" : "drawer-backdrop"} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside
        className={open ? "drawer is-open" : "drawer"}
        aria-label="Menu"
        inert={!open}
        onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
      >
        <div className="drawer-head">
          <span className="logo small drawer-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-mark.png" alt="" width={194} height={361} />
            Soot <span>&amp;</span> Saaz
          </span>
          <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close menu">
            <CloseIcon />
          </button>
        </div>
        <Link href="/products" className="drawer-all">
          Shop all
        </Link>
        {collections.map((c) => (
          <div key={c.key} className="drawer-group">
            <Link href={`/products?collection=${c.key}`} className="drawer-title">
              {c.label}
            </Link>
            <div className="drawer-cats">
              {c.categories.map(({ name, image }) => (
                <Link key={name} href={cat(name)} className="drawer-cat">
                  {image ? <img src={image} alt="" loading="lazy" /> : <span className="nav-menu-blank">{name[0]}</span>}
                  {name}
                </Link>
              ))}
            </div>
          </div>
        ))}
        <Link href={signedIn ? "/account" : "/account/login"} className="drawer-title drawer-account">
          {signedIn ? "My account" : "Log in / Sign up"}
        </Link>
        <div className="drawer-links">
          <Link href="/wishlist">
            <HeartIcon size={15} /> Wishlist ({saved})
          </Link>
          <Link href="/track-order">Track order</Link>
          <Link href="/blog">Journal (blog)</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/size-guide">Size guide</Link>
          <Link href="/returns">Returns</Link>
        </div>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-block drawer-wa">
          <WhatsAppIcon size={20} /> Ask on WhatsApp
        </a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="drawer-insta">
          <InstagramIcon /> Follow @sootandsaaz
        </a>
      </aside>
    </>
  );
}
