import type { Metadata } from "next";
import Link from "next/link";
import { InstagramIcon, WhatsAppIcon } from "@/components/shop/Icons";
import InfoPage from "@/components/shop/InfoPage";
import WhatsAppContactForm from "@/components/shop/WhatsAppContactForm";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_DISPLAY, waLink } from "@/lib/constants";

export const metadata: Metadata = { title: "Contact us", description: "Questions about a kurti, size, colour or your order? Message Soot & Saaz on WhatsApp or Instagram. We reply personally.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return (
    <InfoPage path="/contact" title="Contact us" lead="Questions about size, colour, styling or an order you've placed? We're happy to help." image="/images/cat-earrings.jpg">
      <div className="contact-form card-box">
        <h2>Send us a question</h2>
        <WhatsAppContactForm />
      </div>
      <ul className="contact-cards plain">
        <li>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="contact-card is-wa">
            <span className="contact-icon">
              <WhatsAppIcon size={22} />
            </span>
            <span>
              <strong>WhatsApp</strong>
              <span>{WHATSAPP_DISPLAY || "For questions. Orders are placed here on the website."}</span>
            </span>
          </a>
        </li>
        <li>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="contact-card">
            <span className="contact-icon">
              <InstagramIcon size={22} />
            </span>
            <span>
              <strong>Instagram</strong>
              <span>{INSTAGRAM_HANDLE}</span>
            </span>
          </a>
        </li>
      </ul>
      <p className="muted">
        Looking for an order? <Link href="/track-order">Track it here</Link>. Many answers are in our <Link href="/faq">FAQ</Link>.
      </p>
    </InfoPage>
  );
}
