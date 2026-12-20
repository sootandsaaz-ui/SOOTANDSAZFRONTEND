"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/** Order number + mobile number → that order's page. */
export default function TrackOrderForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const body = JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)));
    try {
      const res = await fetch("/api/orders/track", { method: "POST", headers: { "Content-Type": "application/json" }, body });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error);
      router.push(`/order/${j.orderId}?k=${j.accessKey}`);
    } catch (err) {
      setError((err instanceof Error && err.message) || "Something went wrong. Please try again.");
      setBusy(false);
    }
  };

  return (
    <form className="form card-box track-form" onSubmit={onSubmit}>
      <label>
        Order number
        <input name="orderNumber" placeholder="SS-261218-A1B2C3" autoCapitalize="characters" autoComplete="off" required />
      </label>
      <label>
        Mobile number used for the order
        <input name="phone" type="tel" inputMode="numeric" autoComplete="tel" required />
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button className="btn btn-lg btn-block" disabled={busy}>
        {busy ? "Looking…" : "Find my order"}
      </button>
    </form>
  );
}
