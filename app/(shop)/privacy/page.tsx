import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/shop/InfoPage";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <InfoPage path="/privacy" title="Privacy policy" lead="What we collect, why we need it, and who else sees it." image="/images/cat-kurtas.jpg">
      <h2>What we collect</h2>
      <ul>
        <li>When you order: your name, email, mobile number and delivery address, and what you bought.</li>
        <li>When you create an account: your name, email, mobile number, saved address and a scrambled (hashed) form of your password.</li>
        <li>If you message us on WhatsApp or Instagram: whatever you choose to send.</li>
      </ul>
      <h2>How we use it</h2>
      <p>To take payment, pack and deliver your order, confirm it by email and WhatsApp, answer your questions, and keep the records we&apos;re required to keep. We don&apos;t sell your details.</p>
      <h2>Payments</h2>
      <p>Payments are handled by Razorpay. Your card, UPI and bank details go directly to them, and we never see or store them. We keep only a payment reference.</p>
      <h2>Who we share it with</h2>
      <p>Only those needed to run the shop: Razorpay for payment, our courier for delivery, our email provider and WhatsApp to send your order confirmation, and the companies that host our website and database.</p>
      <h2>Cookies and storage</h2>
      <p>We use a cookie to keep you logged in, and your browser&apos;s storage to remember your cart. Razorpay may set its own cookies in the payment window.</p>
      <h2>Your choices</h2>
      <p>
        You can update your details in <Link href="/account">My account</Link>. To see, correct or delete the information we hold, <Link href="/contact">contact us</Link>. We may need to keep order records that the law requires.
      </p>
    </InfoPage>
  );
}
