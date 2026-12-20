import { notFound } from "next/navigation";

export const metadata = { title: "Explore the shop", robots: { index: false } };

/** Catches every address with no page of its own, so visitors keep the header and footer and see LostPage. */
export default function Missing() {
  notFound();
}
