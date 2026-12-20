"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MAX_QTY_PER_LINE, waLink } from "@/lib/constants";
import { useCart } from "./CartProvider";
import { WhatsAppIcon } from "./Icons";
import QtyStepper from "./QtyStepper";

interface Props {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image?: string;
  sizes: string[];
  stock: number;
  /** Shown as a fixed chip when the product has no size options (e.g. "Free size"). */
  noSizeLabel?: string;
}

export default function AddToCart(p: Props) {
  const { add } = useCart();
  const router = useRouter();
  const [size, setSize] = useState(p.sizes.length === 1 ? p.sizes[0] : "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");

  if (p.stock <= 0)
    return (
      <div className="soldout-note">
        <p>Sold out. Message us and we&apos;ll tell you when it&apos;s back, or suggest something similar.</p>
        <a href={waLink(`Hi! "${p.name}" is sold out. Will it be back? (/products/${p.slug})`)} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">
          <WhatsAppIcon size={18} /> Ask on WhatsApp
        </a>
      </div>
    );

  /** Adds the chosen size and quantity; false if a size still has to be picked. */
  const addToCart = () => {
    if (p.sizes.length && !size) {
      setError("Please choose a size");
      return false;
    }
    setError("");
    add({ productId: p.productId, slug: p.slug, name: p.name, price: p.price, image: p.image, size: size || undefined, qty });
    return true;
  };
  const onAdd = () => {
    if (addToCart()) setAdded(true);
  };
  const onBuyNow = () => {
    if (addToCart()) router.push("/checkout");
  };

  return (
    <div className="buy-box">
      <div className="opt">
        <div className="opt-head">
          <span>
            Size{size && p.sizes.length > 1 ? <>: <strong>{size}</strong></> : null}
          </span>
        </div>
        {p.sizes.length > 0 ? (
          <div className="sizes" role="radiogroup" aria-label="Size">
            {p.sizes.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={s === size}
                className={s === size ? "size is-active" : "size"}
                onClick={() => {
                  setSize(s);
                  setError("");
                }}
              >
                {s}
              </button>
            ))}
          </div>
        ) : (
          <div className="sizes">
            <span className="size is-active is-fixed">{p.noSizeLabel ?? "One size"}</span>
          </div>
        )}
      </div>

      <div className="opt">
        <div className="opt-head">
          <span>Quantity</span>
          {p.stock <= 5 && <span className="low-stock">Only {p.stock} left</span>}
        </div>
        <div className="buy-row">
          <QtyStepper value={qty} max={Math.min(MAX_QTY_PER_LINE, p.stock)} onChange={setQty} />
          <button type="button" className="btn btn-lg buy-btn" onClick={onAdd}>
            Add to cart
          </button>
        </div>
        <button type="button" className="btn btn-lg btn-gold btn-block" onClick={onBuyNow}>
          Buy now
        </button>
        <a href={waLink(`Hi! I have a question about "${p.name}" (/products/${p.slug}).`)} target="_blank" rel="noopener noreferrer" className="ask-wa">
          <WhatsAppIcon size={18} /> Have a question? Ask on WhatsApp
        </a>
      </div>

      {error && <p className="error">{error}</p>}
      {added && (
        <p className="added-note">
          ✓ Added to your cart. <Link href="/cart">View cart →</Link>
        </p>
      )}
    </div>
  );
}
