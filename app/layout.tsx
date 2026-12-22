import type { Metadata, Viewport } from "next";
import { KEYWORDS, SITE_URL } from "@/lib/seo";
import "./fonts.css";
import "./globals.css";

const DESCRIPTION =
  "Shop hand block-printed cotton kurtis, short kurtis, co-ord sets, festive suits and patchwork tops, with handpicked necklaces, bangles, rings and jhumkas. Made in small batches in Jodhpur. Secure UPI and card payment, delivery across India.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Soot & Saaz | Block Print Kurtis, Co-ord Sets & Jewellery from Jodhpur", template: "%s | Soot & Saaz" },
  description: DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: "Soot & Saaz",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Soot & Saaz",
    title: "Soot & Saaz | Block Print Kurtis, Co-ord Sets & Jewellery",
    description: DESCRIPTION,
    images: [{ url: "/images/hero-poster.jpg", alt: "Soot & Saaz block-printed clothing from Jodhpur" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#173d2e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {["manrope-latin", "playfair-display-latin"].map((f) => (
          <link key={f} rel="preload" href={`/fonts/${f}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
      </head>
      <body>{children}</body>
    </html>
  );
}
