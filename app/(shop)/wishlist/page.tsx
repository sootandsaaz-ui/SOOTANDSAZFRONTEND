import type { Metadata } from "next";
import { WishlistView } from "@/components/shop/Wishlist";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };

export default function WishlistPage() {
  return (
    <div className="container wide shop">
      <div className="shop-title">
        <h1>Wishlist</h1>
      </div>
      <WishlistView />
    </div>
  );
}
