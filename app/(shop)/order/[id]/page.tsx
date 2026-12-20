import Link from "next/link";
import { redirect } from "next/navigation";
import { WhatsAppIcon } from "@/components/shop/Icons";
import { apiOrNull } from "@/lib/api";
import { waLink } from "@/lib/constants";
import { formatDate, formatINR } from "@/lib/format";
import type { Order } from "@/lib/types";

export const dynamic = "force-dynamic";
export const metadata = { title: "Your order", robots: { index: false } };

const MESSAGES: Record<string, string> = {
  pending: "This order hasn't been paid for yet. Your cart is still saved, so you can go back and finish paying.",
  paid: "Thank you! Your payment is received and we're preparing your order.",
  processing: "Your order is being packed.",
  shipped: "Your order is on its way.",
  delivered: "Your order has been delivered. Enjoy!",
  cancelled: "This order was cancelled.",
  failed: "The payment couldn't be started, so nothing was charged. Please try again.",
};

const TITLES: Record<string, string> = { pending: "Payment not completed", paid: "Order confirmed", processing: "Being packed", shipped: "On its way", delivered: "Delivered", cancelled: "Order cancelled", failed: "Payment not started" };

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ k?: string; check?: string }>;
}) {
  const { id } = await params;
  const { k, check } = await searchParams;
  if (!/^[a-f0-9]{24}$/.test(id) || !k) redirect("/track-order?missing=1");

  const data = await apiOrNull<{ order: Order }>(`/api/orders/${id}?k=${encodeURIComponent(k)}`);
  if (!data) redirect("/track-order?missing=1");
  const o = data.order;
  // The shopper paid, but the confirmation hasn't reached us yet (Razorpay's webhook will bring it).
  const confirming = o.status === "pending" && !!check;

  const confirmText = [
    `Hi Soot & Saaz! I'd like to confirm my order ${o.orderNumber}.`,
    "",
    ...o.items.map((i) => `• ${i.name}${i.size ? ` (${i.size})` : ""} × ${i.qty}`),
    `Total paid: ${formatINR(o.total)}`,
    "",
    `Name: ${o.customer.name}`,
    `Phone: ${o.customer.phone}`,
    `Email: ${o.customer.email}`,
    `Address: ${o.customer.address}, ${o.customer.city}, ${o.customer.state} ${o.customer.pincode}`,
  ].join("\n");

  return (
    <div className="container narrow page-pad">
      <p className="eyebrow">Order {o.orderNumber}</p>
      <h1>{confirming ? "Confirming your payment" : TITLES[o.status] ?? `Order ${o.status}`}</h1>
      <p className={`status-note status-${o.status}`}>
        {confirming
          ? "Thank you! We're waiting for your payment to be confirmed. Please don't pay again: refresh this page in a minute."
          : (MESSAGES[o.status] ?? "")}
      </p>
      {(o.status === "pending" || o.status === "failed") && !confirming && (
        <Link href="/cart" className="btn btn-lg btn-block order-retry">
          Back to my cart
        </Link>
      )}

      {o.status === "paid" && (
        <div className="card-box order-confirm">
          <p>
            <strong>Confirm on WhatsApp</strong>
            <br />
            <span className="muted small">Opens a chat with us with your order and address already typed in. Just press send.</span>
          </p>
          <a href={waLink(confirmText)} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg">
            <WhatsAppIcon size={20} /> Confirm my order
          </a>
          {o.confirmation?.email === "sent" && <p className="muted small">We&apos;ve also emailed your order details to {o.customer.email}.</p>}
        </div>
      )}

      <div className="card-box">
        {o.items.map((i, n) => (
          <div key={n} className="sum-row">
            <span>
              {i.name}
              {i.size ? ` (${i.size})` : ""} × {i.qty}
            </span>
            <span>{formatINR(i.price * i.qty)}</span>
          </div>
        ))}
        {!!o.discount && (
          <div className="sum-row discount-row">
            <span>Discount{o.couponCode ? ` (${o.couponCode})` : ""}</span>
            <span>−{formatINR(o.discount)}</span>
          </div>
        )}
        <div className="sum-row">
          <span>Shipping</span>
          <span>{o.shipping ? formatINR(o.shipping) : "Free"}</span>
        </div>
        <div className="sum-row total">
          <span>Total</span>
          <span>{formatINR(o.total)}</span>
        </div>
      </div>

      <div className="card-box">
        <h2>Delivering to</h2>
        <p>
          {o.customer.name}
          <br />
          {o.customer.address}, {o.customer.city}, {o.customer.state} {o.customer.pincode}
          <br />
          {o.customer.phone}
          <br />
          {o.customer.email}
        </p>
        <p className="muted small">Placed {formatDate(o.createdAt)}. Save this page&apos;s link to check your order later.</p>
      </div>

      <div className="row">
        <Link href="/products" className="btn btn-light">
          Continue shopping
        </Link>
        <a href={waLink(`Hi! I have a question about my order ${o.orderNumber}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">
          Ask about this order
        </a>
      </div>
    </div>
  );
}
