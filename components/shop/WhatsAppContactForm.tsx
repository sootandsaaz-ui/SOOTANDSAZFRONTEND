"use client";

import { useState } from "react";
import { waLink } from "@/lib/constants";
import { WhatsAppIcon } from "./Icons";

const TOPICS = ["Product question", "Size & fit help", "Jewellery", "My existing order", "Something else"];

/** Builds a WhatsApp message from a few fields and opens the chat. Nothing is sent to our server. */
export default function WhatsAppContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const city = String(f.get("city") ?? "").trim();
    const msg = String(f.get("message") ?? "").trim();
    const text = [`Hi Soot & Saaz!${name ? ` I'm ${name}` : ""}${city ? ` from ${city}` : ""}.`, `Topic: ${topic}`, msg].filter(Boolean).join("\n");
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <form className="wa-form" onSubmit={onSubmit}>
      <div className="wa-topics" role="radiogroup" aria-label="What is it about?">
        {TOPICS.map((t) => (
          <button key={t} type="button" role="radio" aria-checked={t === topic} className={t === topic ? "chip is-active" : "chip"} onClick={() => setTopic(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="wa-fields">
        <label>
          Your name
          <input name="name" autoComplete="name" placeholder="Aanya" />
        </label>
        <label>
          City
          <input name="city" autoComplete="address-level2" placeholder="Jaipur" />
        </label>
        <label className="wide">
          Message
          <textarea name="message" rows={3} placeholder="Is the indigo kurti true to size? I usually wear an M…" required />
        </label>
      </div>
      <button className="btn btn-wa btn-lg btn-block">
        <WhatsAppIcon size={20} /> Send on WhatsApp
      </button>
      <p className="muted small center">Opens WhatsApp with your message ready to send.</p>
    </form>
  );
}
