"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PasswordInput from "./PasswordInput";

/** Opened from the link in the password-reset email. */
export default function ResetForm({ token }: { token: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const password = new FormData(e.currentTarget).get("password");
    const res = await fetch("/api/account/reset", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token, password }) }).catch(() => null);
    if (res?.ok) {
      router.replace("/account");
      router.refresh();
      return;
    }
    setError((await res?.json().catch(() => null))?.error ?? "Something went wrong. Please try again.");
    setBusy(false);
  };

  return (
    <div className="container page-pad auth-wrap">
      <div className="auth card-box">
        <h1>Choose a new password</h1>
        <form className="form" onSubmit={onSubmit}>
          <label>
            <span>
              New password <span className="muted small">(at least 8 characters)</span>
            </span>
            <PasswordInput autoComplete="new-password" minLength={8} />
          </label>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <button className="btn btn-lg btn-block" disabled={busy}>
            {busy ? "Please wait…" : "Save and log in"}
          </button>
        </form>
        <p className="muted small auth-foot">
          <Link href="/account/login">Back to log in</Link>
        </p>
      </div>
    </div>
  );
}
