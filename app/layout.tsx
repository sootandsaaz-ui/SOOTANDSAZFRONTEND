import type { Metadata, Viewport } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const body = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Soot & Saaz — Clothing & Jewellery from Jodhpur", template: "%s · Soot & Saaz" },
  description: "Block-printed kurtis, co-ord sets and festive wear, with necklaces, bangles, rings and jhumkas, from Jodhpur. Shop online with secure payment.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#173d2e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
