import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/shop/InfoPage";
import { FREE_SHIPPING_ABOVE, POLICY, SHIPPING_FEE } from "@/lib/constants";
import { formatINR } from "@/lib/format";

export const metadata: Metadata = { title: "Shipping" };

export default function ShippingPage() {
  return (
    <InfoPage path="/shipping" title="Shipping" lead="What delivery costs, and when to expect your parcel." image="/images/cat-fabrics.jpg">
      <h2>Cost</h2>
      <table className="info-table">
        <tbody>
          <tr>
            <th>Orders above {formatINR(FREE_SHIPPING_ABOVE)}</th>
            <td>Free</td>
          </tr>
          <tr>
            <th>All other orders</th>
            <td>{formatINR(SHIPPING_FEE)} flat</td>
          </tr>
        </tbody>
      </table>
      <h2>Timing</h2>
      <ul>
        <li>Packing and dispatch: usually {POLICY.dispatch} working days after payment.</li>
        <li>Delivery: usually {POLICY.delivery} working days after dispatch, depending on your pincode.</li>
      </ul>
      <p>These are estimates. Festivals, weather and courier delays can add a few days.</p>
      <h2>Where we deliver</h2>
      <p>We deliver to addresses in India. Please check your pincode and mobile number carefully at checkout, because the courier uses both.</p>
      <h2>Following your order</h2>
      <p>
        Use <Link href="/track-order">Track your order</Link> with your order number and mobile number. If you have an account, your orders are also under <Link href="/account">My account</Link>.
      </p>
    </InfoPage>
  );
}
