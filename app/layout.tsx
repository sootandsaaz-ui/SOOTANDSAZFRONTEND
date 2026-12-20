import type { Metadata, Viewport } from "next";
import "./fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Soot & Saaz — Clothing & Jewellery from Jodhpur", template: "%s · Soot & Saaz" },
  description: "Block-printed kurtis, co-ord sets and festive wear, with necklaces, bangles, rings and jhumkas, from Jodhpur. Shop online with secure payment.",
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
