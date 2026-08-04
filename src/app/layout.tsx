import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Cinzel, Playfair_Display } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-cinzel",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Save the Date — Parth & Namrata",
  description:
    "A beautiful surprise awaits. Scratch to reveal our special date.",
  openGraph: {
    title: "Save the Date — Parth & Namrata",
    description: "A beautiful surprise awaits. Scratch to reveal our special date.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Save the Date — Parth & Namrata",
    description: "A beautiful surprise awaits. Scratch to reveal our special date.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${cinzel.variable} ${playfair.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
