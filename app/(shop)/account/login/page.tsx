"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import AddressFields from "@/components/shop/AddressFields";
import PasswordInput from "@/components/shop/PasswordInput";

type Mode = "login" | "register" | "forgot";

function AuthForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [mode, setMode] = useState<Mode>(params.get("mode") === "register" ? "register" : "login");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState("");
  const next = params.get("next") ?? "";
  const toCheckout = next === "/checkout";

  const show = (m: Mode) => {
    setMode(m);
    setError("");
    setSentTo("");
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const values = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch(`/api/account/${mode}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) }).catch(() => null);
    if (!res?.ok) {
      setError((await res?.json().catch(() => null))?.error ?? "Something went wrong. Please try again.");
      setBusy(false);
    } else if (mode === "forgot") {
      setSentTo(String(values.email));
      setBusy(false);
    } else {
      // Only ever go to a page of this site.
      router.replace(/^\/(?![/\\])/.test(next) ? next : "/account");
      router.refresh();
    }
  };

  const title = { login: toCheckout ? "Log in to check out" : "Welcome back", register: toCheckout ? "Create an account to check out" : "Join Soot & Saaz", forgot: "Forgot your password?" }[mode];
  const lead = {
    login: toCheckout ? "Your cart is saved. Log in and you'll go straight to payment." : "Log in to see your orders and check out faster.",
    register: "Fill in your details once. We'll use them for delivery and to confirm your orders by email and WhatsApp.",
    forgot: "Enter your email and we'll send you a link to choose a new one.",
  }[mode];

  return (
    <div className="container page-pad auth-wrap">
      <div className={mode === "register" ? "auth auth-wide card-box" : "auth card-box"}>
        <div className="auth-tabs" role="tablist">
          <button type="button" role="tab" aria-selected={mode !== "register"} className={mode !== "register" ? "is-active" : ""} onClick={() => show("login")}>
            Log in
          </button>
          <button type="button" role="tab" aria-selected={mode === "register"} className={mode === "register" ? "is-active" : ""} onClick={() => show("register")}>
            Create account
          </button>
        </div>
        <h1>{title}</h1>
        <p className="muted">{lead}</p>
        {sentTo ? (
          <p className="notice" role="status">
            If {sentTo} has an account, a link is on its way. It works for one hour. Check your spam folder too.
          </p>
        ) : (
          <form className="form" onSubmit={onSubmit} key={mode}>
            {mode === "register" ? (
              <AddressFields />
            ) : (
              <label>
                Email
                <input name="email" type="email" autoComplete="email" required />
              </label>
            )}
            {mode !== "forgot" && (
              <label>
                <span>Password {mode === "register" && <span className="muted small">(at least 8 characters)</span>}</span>
                <PasswordInput autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={mode === "register" ? 8 : undefined} />
              </label>
            )}
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            <button className="btn btn-lg btn-block" disabled={busy}>
              {busy ? "Please wait…" : mode === "forgot" ? "Send me the link" : toCheckout ? "Continue to checkout" : mode === "login" ? "Log in" : "Create account"}
            </button>
          </form>
        )}
        <p className="muted small auth-foot">
          {mode === "login" && (
            <>
              <button type="button" className="link" onClick={() => show("forgot")}>
                Forgot password?
              </button>{" "}
              · New here?{" "}
              <button type="button" className="link" onClick={() => show("register")}>
                Create an account
              </button>
            </>
          )}
          {mode === "register" && (
            <>
              By creating an account you agree to our <Link href="/terms">terms</Link> and <Link href="/privacy">privacy policy</Link>.
            </>
          )}
          {mode === "forgot" && (
            <button type="button" className="link" onClick={() => show("login")}>
              Back to log in
            </button>
          )}
        </p>
      </div>
    </div>
  );
}

export default function AccountLoginPage() {
  return (
    <Suspense>
      <AuthForm />
    </Suspense>
  );
}
