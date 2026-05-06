import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CostCompass — AI API Cost Intelligence",
  description:
    "Stop overpaying for AI. CostCompass audits your AI API spend, identifies expensive patterns like Computer Use, and recommends structured API alternatives that cost up to 45x less.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
