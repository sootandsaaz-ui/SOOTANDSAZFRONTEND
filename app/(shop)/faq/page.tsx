import type { Metadata } from "next";
import InfoPage from "@/components/shop/InfoPage";
import { FREE_SHIPPING_ABOVE, POLICY, SHIPPING_FEE } from "@/lib/constants";
import { formatINR } from "@/lib/format";

export const metadata: Metadata = { title: "FAQ: sizes, shipping, returns & payment", description: "Answers about sizing, delivery across India, returns and exchanges, and secure payment for Soot & Saaz kurtis, co-ord sets and jewellery.", alternates: { canonical: "/faq" } };

const FAQ: [string, [string, string][]][] = [
  [
    "Ordering & payment",
    [
      ["How do I order?", "Choose your size, add the piece to your cart and go to checkout. You'll log in or create an account with your address first, so you can see all your orders in one place. After payment we confirm your order by email and WhatsApp."],
      ["How can I pay?", "By UPI, card, netbanking or wallet, through Razorpay's secure payment window. We never see or store your card details."],
      ["Can I order on WhatsApp?", "Orders are placed on the website. WhatsApp is there for questions about size, colour, styling or an order you've already placed."],
      ["My payment failed but money was taken. What now?", "Please don't pay again. Wait a few minutes and check your order with Track your order. If it still shows as unpaid, send us your order number and we'll look into it."],
      ["Where do I enter a discount code?", "At checkout, under the order summary."],
    ],
  ],
  [
    "Shipping & returns",
    [
      ["What does shipping cost?", `Shipping is free on orders above ${formatINR(FREE_SHIPPING_ABOVE)}. Below that it's a flat ${formatINR(SHIPPING_FEE)}.`],
      ["How long does delivery take?", `We usually pack orders in ${POLICY.dispatch} working days, and delivery takes a further ${POLICY.delivery} working days.`],
      ["Can I return something?", `Yes, within ${POLICY.returnDays} days of delivery if it's unworn with its tags on. For hygiene reasons, earrings can't be returned unless they arrive damaged.`],
    ],
  ],
  [
    "Our pieces",
    [
      ["How do I choose my size?", "Compare your measurements with our size guide. If you're between two sizes, ask us on WhatsApp."],
      ["Why does my piece look a little different from the photo?", "Block prints and hand stitching vary slightly from piece to piece. Colours can also look different on different screens."],
      ["Will a sold-out piece come back?", "Sometimes. We work in small batches, so ask us on WhatsApp and follow us on Instagram for new drops."],
    ],
  ],
];

export default function FaqPage() {
  return (
    <InfoPage path="/faq" title="FAQ" lead="Quick answers about ordering, payment, delivery and our pieces." image="/images/cat-bangles.jpg">
      {FAQ.map(([group, items]) => (
        <section key={group}>
          <h2>{group}</h2>
          {items.map(([q, a]) => (
            <details key={q} className="faq">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      ))}
    </InfoPage>
  );
}
