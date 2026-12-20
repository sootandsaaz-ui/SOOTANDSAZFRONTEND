import type { Metadata } from "next";
import { redirect } from "next/navigation";
import CheckoutForm from "@/components/shop/CheckoutForm";
import { apiOrNull } from "@/lib/api";

type Me = { customer: { name: string; email: string; phone?: string; address?: Record<string, string> } };

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

/** Shoppers log in (or sign up) first, then come straight back here with their details filled in. */
export default async function CheckoutPage() {
  const me = await apiOrNull<Me>("/api/account/me", { auth: true });
  if (!me) redirect("/account/login?next=/checkout");
  const { name, email, phone, address } = me.customer;
  return <CheckoutForm profile={{ name, email, phone: phone ?? "", ...address }} />;
}
