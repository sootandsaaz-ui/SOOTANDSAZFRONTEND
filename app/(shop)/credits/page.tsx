import type { Metadata } from "next";
import { PHOTO_CREDITS } from "@/lib/credits";

export const metadata: Metadata = { title: "Photo credits" };

export default function CreditsPage() {
  return (
    <div className="container narrow page-pad">
      <h1>Photo credits</h1>
      <p className="muted">Some photographs on this site come from Wikimedia Commons and are used under the licences below.</p>
      <ul className="credits">
        {PHOTO_CREDITS.map((c) => (
          <li key={c.source}>
            <a href={c.source} target="_blank" rel="noopener noreferrer">
              {c.subject}
            </a>{" "}
            by {c.author} · <span className="muted">{c.license}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
