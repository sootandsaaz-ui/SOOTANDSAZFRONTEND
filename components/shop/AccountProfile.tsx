"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Profile = { name: string; phone: string; address: string; city: string; state: string; pincode: string };

export default function AccountProfile({ initial }: { initial: Profile }) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const res = await fetch("/api/account/me", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
    });
    const j = await res.json().catch(() => ({}));
    setBusy(false);
    setMsg(res.ok ? { ok: true, text: "Saved. We'll use this address at checkout." } : { ok: false, text: j.error ?? "Could not save" });
  };

  return (
    <form className="form card-box" onSubmit={onSubmit}>
      <label>
        Name
        <input name="name" defaultValue={initial.name} required />
      </label>
      <label>
        Mobile number
        <input name="phone" type="tel" defaultValue={initial.phone} inputMode="numeric" />
      </label>
      <label>
        Address
        <input name="address" defaultValue={initial.address} autoComplete="street-address" />
      </label>
      <div className="form-grid">
        <label>
          City
          <input name="city" defaultValue={initial.city} />
        </label>
        <label>
          State
          <input name="state" defaultValue={initial.state} />
        </label>
        <label>
          Pincode
          <input name="pincode" defaultValue={initial.pincode} inputMode="numeric" />
        </label>
      </div>
      {msg && <p className={msg.ok ? "success small" : "error small"}>{msg.text}</p>}
      <button className="btn" disabled={busy}>
        {busy ? "Saving…" : "Save details"}
      </button>
    </form>
  );
}

export function LogoutButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      className="btn btn-light"
      onClick={async () => {
        await fetch("/api/account/logout", { method: "POST" });
        router.push("/");
        router.refresh();
      }}
    >
      Log out
    </button>
  );
}

