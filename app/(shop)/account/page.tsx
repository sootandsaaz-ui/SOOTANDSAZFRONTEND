import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AccountProfile, { LogoutButton } from "@/components/shop/AccountProfile";
import { apiOrNull } from "@/lib/api";
import { formatDate, formatINR } from "@/lib/format";
import type { Order } from "@/lib/types";

type Me = { customer: { name: string; email: string; phone?: string; address?: { address?: string; city?: string; state?: string; pincode?: string } } };

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "My account", robots: { index: false } };

const LABEL: Record<string, string> = {
  pending: "Payment not completed",
  paid: "Confirmed",
  processing: "Being packed",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
  failed: "Not completed",
};

export default async function AccountPage() {
  const [me, list] = await Promise.all([
    apiOrNull<Me>("/api/account/me", { auth: true }),
    apiOrNull<{ orders: Order[] }>("/api/account/orders", { auth: true }),
  ]);
  if (!me) redirect("/account/login?next=/account");
  const c = me.customer;
  const orders = list?.orders ?? [];

  return (
    <div className="container page-pad">
      <div className="account-head">
        <div>
          <p className="eyebrow">My account</p>
          <h1>Hello, {c.name.split(" ")[0]}</h1>
          <p className="muted">{c.email}</p>
        </div>
        <LogoutButton />
      </div>

      <div className="account-grid">
        <section>
          <h2>My orders</h2>
          {orders.length ? (
            <ul className="plain order-cards">
              {orders.map((o) => (
                <li key={String(o._id)}>
                  <Link href={`/order/${o._id}?k=${o.accessKey}`} className="order-card">
                    <div className="order-thumbs">
                      {o.items.slice(0, 3).map((i, n) => (i.image ? <img key={n} src={i.image} alt="" /> : <span key={n} className="img-placeholder thumb">{i.name[0]}</span>))}
                    </div>
                    <div className="grow">
                      <strong>{o.orderNumber}</strong>
                      <p className="muted small">
                        {formatDate(o.createdAt)} · {o.items.reduce((n, i) => n + i.qty, 0)} item(s)
                      </p>
                    </div>
                    <div className="order-right">
                      <strong>{formatINR(o.total)}</strong>
                      <span className={`status status-${o.status}`}>{LABEL[o.status] ?? o.status}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="card-box">
              <p className="muted">No orders yet. Orders you place while logged in will show up here.</p>
              <Link href="/products" className="btn">
                Start shopping
              </Link>
            </div>
          )}
        </section>
        <aside>
          <h2>My details</h2>
          <AccountProfile
            initial={{
              name: c.name,
              phone: c.phone ?? "",
              address: c.address?.address ?? "",
              city: c.address?.city ?? "",
              state: c.address?.state ?? "",
              pincode: c.address?.pincode ?? "",
            }}
          />
        </aside>
      </div>
    </div>
  );
}
