import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/shop/InfoPage";
import TrackOrderForm from "@/components/shop/TrackOrderForm";

export const metadata: Metadata = { title: "Track your order" };

export default async function TrackOrderPage({ searchParams }: { searchParams: Promise<{ missing?: string }> }) {
  const { missing } = await searchParams;
  return (
    <InfoPage path="/track-order" title="Track your order" lead="See where your order is, any time. No account needed." image="/images/craft.jpg">
      {missing && (
        <p className="notice" role="status">
          We couldn&apos;t open that order link. Enter your details below and we&apos;ll find it.
        </p>
      )}
      <TrackOrderForm />
      <p className="muted">
        Ordered while logged in? All your orders are in <Link href="/account">My account</Link>. Can&apos;t find your order number? <Link href="/contact">Contact us</Link>.
      </p>
    </InfoPage>
  );
}
