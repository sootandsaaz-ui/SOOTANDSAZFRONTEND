import type { Metadata } from "next";
import InfoPage from "@/components/shop/InfoPage";
import { waLink } from "@/lib/constants";

export const metadata: Metadata = { title: "Size guide" };

/** Body measurements in inches. A general Indian women's chart: replace with your own patterns' measurements if they differ. */
const SIZES = [
  ["XS", 32, 26, 35],
  ["S", 34, 28, 37],
  ["M", 36, 30, 39],
  ["L", 38, 32, 41],
  ["XL", 40, 34, 43],
  ["XXL", 42, 36, 45],
] as const;

const cm = (n: number) => Math.round(n * 2.54);

export default function SizeGuidePage() {
  return (
    <InfoPage path="/size-guide" title="Size guide" lead="Body measurements for our kurtis, tops and sets. A guide, not a guarantee: fit varies with the cut." image="/images/cat-tops.jpg">
      <h2>Clothing</h2>
      <div className="table-scroll">
        <table className="info-table">
          <thead>
            <tr>
              <th>Size</th>
              <th>Bust</th>
              <th>Waist</th>
              <th>Hips</th>
            </tr>
          </thead>
          <tbody>
            {SIZES.map(([size, ...m]) => (
              <tr key={size}>
                <th>{size}</th>
                {m.map((n, i) => (
                  <td key={i}>
                    {n}&quot; <span className="muted small">({cm(n)} cm)</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>How to measure</h2>
      <ul>
        <li>Bust: around the fullest part, with the tape level.</li>
        <li>Waist: around the narrowest part, without pulling tight.</li>
        <li>Hips: around the fullest part, feet together.</li>
      </ul>
      <p>Between two sizes? Choose the larger one for a relaxed fit.</p>
      <h2>Bangles and rings</h2>
      <p>For bangles, press your thumb to your little finger and measure around the widest part of your hand. For rings, wrap a thin strip of paper around your finger and measure its length. Compare with the size on the product page.</p>
      <a href={waLink("Hi! Can you help me choose a size?")} target="_blank" rel="noopener noreferrer" className="btn btn-wa-outline">
        Ask us about your size
      </a>
    </InfoPage>
  );
}
