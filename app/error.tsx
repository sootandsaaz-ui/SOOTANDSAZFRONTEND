"use client";

/** Shown if a page can't load, usually because the backend is down or restarting. */
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="container lost">
      <p className="eyebrow">Soot &amp; Saaz</p>
      <h1>We&apos;ll be right back</h1>
      <p className="muted">The shop is having a short pause. Your cart is safe. Please try again in a moment.</p>
      <button
        className="btn btn-lg"
        onClick={() => {
          reset();
          window.location.reload();
        }}
      >
        Try again
      </button>
    </main>
  );
}
