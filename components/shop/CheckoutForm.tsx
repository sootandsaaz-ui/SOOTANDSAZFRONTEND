"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AddressFields from "@/components/shop/AddressFields";
import { useCart } from "@/components/shop/CartProvider";
import { ShieldIcon } from "@/components/shop/Icons";
import { formatINR, shippingFor } from "@/lib/format";

/* Razorpay Checkout (loaded from Razorpay's CDN on demand). */
interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}
interface RazorpayInstance {
  open: () => void;
  on: (event: string, cb: (r: { error?: { description?: string } }) => void) => void;
}
declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

function loadRazorpay(): Promise<boolean> {
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

/**
 * Delivery details, then Razorpay's payment window. The backend sets the amount and checks the
 * payment signature; the cart is only emptied once a payment has gone through.
 */
export default function CheckoutForm({ profile }: { profile: Record<string, string> }) {
  const router = useRouter();
  const { items, subtotal, clear, ready } = useCart();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [code, setCode] = useState("");
  const [coupon, setCoupon] = useState<{ code: string; discount: number; label: string } | null>(null);
  const [couponMsg, setCouponMsg] = useState("");

  // A cart change can push the order under a code's minimum: re-check it.
  useEffect(() => {
    if (!coupon) return;
    fetch("/api/coupons/check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: coupon.code, subtotal }) })
      .then((r) => r.json().then((j) => ({ ok: r.ok, j })))
      .then(({ ok, j }) => {
        if (ok) setCoupon(j);
        else {
          setCoupon(null);
          setCouponMsg(j.error);
        }
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subtotal]);

  const applyCode = async () => {
    setCouponMsg("");
    if (!code.trim()) return;
    const r = await fetch("/api/coupons/check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, subtotal }) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) {
      setCoupon(j);
      setCode("");
    } else setCouponMsg(j.error ?? "That code isn't valid");
  };

  if (!ready) return <p className="container page-pad muted">Loading…</p>;
  if (!items.length) {
    return (
      <div className="container empty">
        <h1>Your cart is empty</h1>
        <Link href="/products" className="btn">
          Start shopping
        </Link>
      </div>
    );
  }

  const discount = coupon?.discount ?? 0;
  const shipping = shippingFor(subtotal - discount);
  const total = subtotal - discount + shipping;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    const customer = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const [loaded, res] = await Promise.all([
        loadRazorpay(),
        fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ customer, coupon: coupon?.code, items: items.map((i) => ({ productId: i.productId, size: i.size, qty: i.qty })) }),
        }),
      ]);
      const data = await res.json();
      if (data.login) {
        router.push("/account/login?next=/checkout");
        return;
      }
      if (!res.ok) throw new Error(data.error ?? "Something went wrong");
      if (!loaded || !window.Razorpay) throw new Error("Couldn't load the payment window. Check your connection and try again.");

      const rzp = new window.Razorpay({
        key: data.keyId,
        order_id: data.razorpayOrderId,
        amount: data.amount,
        currency: data.currency,
        name: data.storeName,
        description: `Order ${data.orderNumber}`,
        prefill: data.prefill,
        theme: { color: "#173d2e" },
        handler: async (r: RazorpayResponse) => {
          const ok = await fetch("/api/checkout/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(r),
          }).then(
            (v) => v.ok,
            () => false,
          );
          clear();
          // If this check fails (e.g. the connection dropped), Razorpay's webhook still confirms a real payment.
          router.push(`/order/${data.orderId}?k=${data.accessKey}${ok ? "" : "&check=1"}`);
        },
        modal: {
          ondismiss: () => {
            setBusy(false);
            setError("Payment wasn't completed. Your cart is saved, so you can try again.");
          },
        },
      });
      rzp.on("payment.failed", (r) => setError(r.error?.description ?? "Payment failed. Please try again."));
      rzp.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setBusy(false);
    }
  };

  return (
    <div className="container page-pad">
      <p className="eyebrow">
        <ShieldIcon size={14} /> Secure checkout
      </p>
      <h1>Checkout</h1>
      <div className="cart">
        <form className="form card-box" onSubmit={onSubmit}>
          <h2>Delivery details</h2>
          <p className="muted small checkout-as">
            Logged in as <strong>{profile.email}</strong>
          </p>
          <AddressFields values={profile} />
          <p className="muted small">We&apos;ll confirm your order by email and WhatsApp, so please check both are right.</p>
          {error && <p className="error">{error}</p>}
          <button className="btn btn-block btn-lg" disabled={busy}>
            {busy ? "Opening payment…" : `Pay ${formatINR(total)}`}
          </button>
          <ul className="pay-methods plain" aria-label="Ways to pay">
            {["UPI", "Cards", "Netbanking", "Wallets"].map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <p className="muted small center pay-note">
            Paid securely through Razorpay. By paying you agree to our <Link href="/terms">terms</Link> and <Link href="/returns">returns policy</Link>.
          </p>
        </form>
        <aside className="summary">
          <h2>Order summary</h2>
          {items.map((i) => (
            <div key={`${i.productId}-${i.size ?? ""}`} className="sum-row">
              <span>
                {i.name}
                {i.size ? ` (${i.size})` : ""} × {i.qty}
              </span>
              <span>{formatINR(i.price * i.qty)}</span>
            </div>
          ))}
          <div className="sum-row">
            <span>Subtotal</span>
            <span>{formatINR(subtotal)}</span>
          </div>
          {coupon && (
            <div className="sum-row discount-row">
              <span>
                Discount <span className="code-tag">{coupon.code}</span>{" "}
                <button type="button" className="link small" onClick={() => setCoupon(null)}>
                  remove
                </button>
              </span>
              <span>−{formatINR(coupon.discount)}</span>
            </div>
          )}
          <div className="sum-row">
            <span>Shipping</span>
            <span>{shipping ? formatINR(shipping) : "Free"}</span>
          </div>
          <div className="sum-row total">
            <span>Total</span>
            <span>{formatINR(total)}</span>
          </div>
          {!coupon && (
            <div className="coupon-box">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    applyCode();
                  }
                }}
                placeholder="Discount code"
                aria-label="Discount code"
              />
              <button type="button" className="btn btn-light" onClick={applyCode}>
                Apply
              </button>
            </div>
          )}
          {couponMsg && <p className="error small">{couponMsg}</p>}
          {coupon && <p className="success small">{coupon.label} applied</p>}
        </aside>
      </div>
    </div>
  );
}
