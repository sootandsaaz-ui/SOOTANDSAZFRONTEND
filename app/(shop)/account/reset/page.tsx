import type { Metadata } from "next";
import ResetForm from "@/components/shop/ResetForm";

export const metadata: Metadata = { title: "Choose a new password", robots: { index: false }, referrer: "no-referrer" };

export default async function ResetPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  return <ResetForm token={String((await searchParams).token ?? "")} />;
}
