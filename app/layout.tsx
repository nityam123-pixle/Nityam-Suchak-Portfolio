import type React from "react";
import type { Metadata, Viewport } from "next";
import { Playfair_Display, Geist_Mono, Inter } from "next/font/google";
import { Azeret_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { soehne } from "@/lib/fonts";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800"],
});
const Mono = Azeret_Mono({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Nityam Portfolio",
  description:
    "System Architect & Interface Designer crafting intelligent digital experiences",
};

export const viewport: Viewport = {
  themeColor: "#1a1a1a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${geistMono.variable} ${inter.variable} ${soehne.variable} ${Mono.variable}`}
    >
      <body className="font-sans antialiased overflow-x-hidden">
        <div className="noise-overlay overflow-x-hidden" />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
