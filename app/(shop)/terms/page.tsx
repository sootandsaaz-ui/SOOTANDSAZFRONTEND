import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/shop/InfoPage";
import { POLICY } from "@/lib/constants";

export const metadata: Metadata = { title: "Terms of service" };

export default function TermsPage() {
  return (
    <InfoPage path="/terms" title="Terms of service" lead="The basics of buying from Soot & Saaz." image="/images/cat-sarees.jpg">
      <h2>Orders</h2>
      <p>Your order is confirmed once your payment is successful. We work in small batches, so if a piece turns out to be unavailable we&apos;ll tell you and refund it in full.</p>
      <h2>Prices and payment</h2>
      <p>Prices are in Indian rupees and include taxes. Any shipping charge is shown before you pay. Payments are processed by Razorpay.</p>
      <h2>Our pieces</h2>
      <p>Many of our pieces are printed or stitched by hand, so small variations are normal and aren&apos;t defects. Colours may look slightly different on your screen.</p>
      <h2>Delivery, returns and refunds</h2>
      <p>
        See <Link href="/shipping">Shipping</Link> and <Link href="/returns">Returns &amp; refunds</Link>. Return requests should reach us within {POLICY.returnDays} days of delivery.
      </p>
      <h2>Discount codes</h2>
      <p>One code can be used per order. Codes may have a minimum order value, an end date or a limited number of uses.</p>
      <h2>Your account</h2>
      <p>Please keep your password private and your details up to date.</p>
      <h2>Photos and designs</h2>
      <p>
        Our photos, text and designs belong to Soot &amp; Saaz unless they&apos;re listed in our <Link href="/credits">photo credits</Link>. Please don&apos;t use them commercially without asking.
      </p>
      <h2>Questions</h2>
      <p>
        These terms follow the laws of India. If anything is unclear, <Link href="/contact">contact us</Link>.
      </p>
    </InfoPage>
  );
}
