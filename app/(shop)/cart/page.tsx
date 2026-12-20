"use client";

import Link from "next/link";
import { useCart } from "@/components/shop/CartProvider";
import { ShieldIcon } from "@/components/shop/Icons";
import QtyStepper from "@/components/shop/QtyStepper";
import { FREE_SHIPPING_ABOVE, MAX_QTY_PER_LINE } from "@/lib/constants";
import { formatINR, shippingFor } from "@/lib/format";

export default function CartPage() {
  const { items, subtotal, setQty, remove, ready } = useCart();
  if (!ready) return <p className="container page-pad muted">Loading your cart…</p>;

  if (!items.length) {
    return (
      <div className="container empty cart-empty">
        <h1>Your cart is empty</h1>
        <p className="muted">Your next favourite kurti, or the perfect pair of jhumkas, is waiting.</p>
        <div className="row" style={{ justifyContent: "center" }}>
          <Link href="/products?collection=clothing" className="btn">
            Shop clothing
          </Link>
          <Link href="/products?collection=jewellery" className="btn btn-light">
            Shop jewellery
          </Link>
        </div>
      </div>
    );
  }

  const shipping = shippingFor(subtotal);
  const toFree = Math.max(0, FREE_SHIPPING_ABOVE - subtotal);
  const count = items.reduce((n, i) => n + i.qty, 0);

  return (
    <div className="container page-pad">
      <div className="cart-head">
        <h1>Your cart</h1>
        <span className="muted">
          {count} {count === 1 ? "item" : "items"}
        </span>
      </div>

      <div className="ship-meter" role="status">
        <p>{toFree > 0 ? <>You&apos;re {formatINR(toFree)} away from <strong>free shipping</strong></> : <>🎉 You&apos;ve unlocked <strong>free shipping</strong></>}</p>
        <div className="ship-bar">
          <span style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_ABOVE) * 100)}%` }} />
        </div>
      </div>

      <div className="cart">
        <ul className="cart-items">
          {items.map((i) => (
            <li key={`${i.productId}-${i.size ?? ""}`} className="cart-item">
              <Link href={`/products/${i.slug}`} className="cart-thumb">
                {i.image ? <img src={i.image} alt="" /> : <div className="img-placeholder">{i.name[0]}</div>}
              </Link>
              <div className="cart-info">
                <Link href={`/products/${i.slug}`} className="cart-name">
                  {i.name}
                </Link>
                <p className="muted small">
                  {i.size ? `Size: ${i.size} · ` : ""}
                  {formatINR(i.price)} each
                </p>
                <div className="cart-controls">
                  <QtyStepper small value={i.qty} max={MAX_QTY_PER_LINE} onChange={(n) => setQty(i.productId, i.size, n)} />
                  <button type="button" className="cart-remove" onClick={() => remove(i.productId, i.size)}>
                    Remove
                  </button>
                </div>
              </div>
              <strong className="line-total">{formatINR(i.price * i.qty)}</strong>
            </li>
          ))}
        </ul>

        <aside className="summary">
          <h2 className="summary-title">Order summary</h2>
          <div className="sum-row">
            <span>Subtotal</span>
            <span>{formatINR(subtotal)}</span>
          </div>
          <div className="sum-row">
            <span>Shipping</span>
            <span>{shipping ? formatINR(shipping) : <span className="free">Free</span>}</span>
          </div>
          <div className="sum-row total">
            <span>Total</span>
            <span>{formatINR(subtotal + shipping)}</span>
          </div>
          <p className="muted small tax-note">Inclusive of all taxes</p>
          <Link href="/checkout" className="btn btn-lg btn-block">
            Checkout
          </Link>
          <p className="secure-note">
            <ShieldIcon size={16} /> Secure payment by UPI, cards &amp; netbanking
          </p>
          <Link href="/products" className="keep-shopping">
            ← Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
