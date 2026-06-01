import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FoodFlow AI - AI-Powered Food Automation for Restaurants & Hotels",
  description:
    "FoodFlow AI turns QR scans into orders, reviews, attributed revenue, and transparent commission reports for restaurants, hotels, and tourism corridors.",
  keywords:
    "restaurant AI, food automation, QR menu, hotel food concierge, Toronto restaurants, revenue attribution, AI menu assistant",
  openGraph: {
    title: "FoodFlow AI",
    description: "AI-powered food automation for restaurants, hotels, and tourist destinations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0a0a0f] text-white">{children}</body>
    </html>
  );
}
