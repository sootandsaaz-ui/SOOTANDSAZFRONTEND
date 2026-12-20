import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { WhatsAppIcon } from "@/components/shop/Icons";
import { apiOrNull } from "@/lib/api";
import { waLink } from "@/lib/constants";
import { formatDate, formatINR } from "@/lib/format";
import type { Order } from "@/lib/types";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ k?: string; check?: string }> };

/** The order if the link's secret key is right, else null. */
const load = async (id: string, k?: string) => (/^[a-f0-9]{24}$/.test(id) && k ? (await apiOrNull<{ order: Order }>(`/api/orders/${id}?k=${encodeURIComponent(k)}`))?.order ?? null : null);

async function siteUrl() {
  const h = await headers();
  const host = h.get("host") ?? "www.sootandsaaz.com";
  return `${host.startsWith("localhost") ? "http" : "https"}://${host}`;
}

/** The product photo in the link preview is what makes it show up in a WhatsApp chat. */
export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ id }, { k }] = await Promise.all([params, searchParams]);
  const o = await load(id, k);
  const image = o?.items.find((i) => i.image)?.image;
  const title = o ? `Order ${o.orderNumber}` : "Your order";
  return {
    metadataBase: new URL(await siteUrl()),
    title,
    robots: { index: false },
    openGraph: o ? { title: `${title} · Soot & Saaz`, description: o.items.map((i) => `${i.name}${i.size ? ` (${i.size})` : ""} × ${i.qty}`).join(", "), images: image ? [image] : undefined } : undefined,
  };
}

const MESSAGES: Record<string, string> = {
  pending: "This order hasn't been paid for yet. Your cart is still saved, so you can go back and finish paying.",
  paid: "Thank you! Your payment is received and we're preparing your order.",
  processing: "Your order is packed and ready for shipment.",
  shipped: "Your order is on its way.",
  delivered: "Your order has been delivered. Enjoy!",
  cancelled: "This order was cancelled.",
  failed: "The payment couldn't be started, so nothing was charged. Please try again.",
};

const TITLES: Record<string, string> = { pending: "Payment not completed", paid: "Order confirmed", processing: "Packed", shipped: "On its way", delivered: "Delivered", cancelled: "Order cancelled", failed: "Payment not started" };

export default async function OrderPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { k, check } = await searchParams;
  const o = await load(id, k);
  if (!o) redirect("/track-order?missing=1");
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
    "",
    `${await siteUrl()}/order/${id}?k=${k}`,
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
            <span className="muted small">Opens a chat with us with your order, photo and address already filled in. Just press send.</span>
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
            <span className="order-item">
              {i.image && <img src={i.image} alt="" />}
              <span>
                {i.name}
                {i.size ? ` (${i.size})` : ""} × {i.qty}
              </span>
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
