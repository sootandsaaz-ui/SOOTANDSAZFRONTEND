import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/shop/InfoPage";
import { POLICY } from "@/lib/constants";

export const metadata: Metadata = { title: "Returns & refunds" };

export default function ReturnsPage() {
  return (
    <InfoPage path="/returns" title="Returns & refunds" lead="Not quite right? Here's how returns, exchanges and cancellations work." image="/images/cat-dupattas.jpg">
      <h2>Returns and exchanges</h2>
      <p>You can ask for a return or exchange within {POLICY.returnDays} days of delivery. The piece should be:</p>
      <ul>
        <li>unworn, unwashed and free of marks or perfume</li>
        <li>with its tags and original packaging</li>
      </ul>
      <p>For hygiene reasons, earrings can&apos;t be returned unless they arrive damaged or incorrect.</p>
      <h2>Damaged or wrong item</h2>
      <p>Tell us within {POLICY.damageHours} hours of delivery, with a photo of the piece and its packaging, and we&apos;ll put it right.</p>
      <h2>Cancelling an order</h2>
      <p>You can cancel any time before the order is shipped. Once it&apos;s on its way, please wait for it to arrive and request a return instead.</p>
      <h2>Refunds</h2>
      <p>Approved refunds go back to the way you paid, and usually take {POLICY.refund} working days to appear.</p>
      <h2>How to start</h2>
      <p>
        <Link href="/contact">Contact us</Link> with your order number and what you&apos;d like to do.
      </p>
    </InfoPage>
  );
}
