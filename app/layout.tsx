import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { StickyButtons } from "@/components/sticky-buttons";
import { Analytics } from "@vercel/analytics/next"

// SpendCraft V2 design system: Poppins for the entire site (UI uses weights 400–600).
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FynovaTax | Expert Tax & Accounting Services",
  description: "Professional tax solutions for individuals and businesses across the United States",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-sans antialiased">
        <Navbar />
        {children}
        <StickyButtons />
        <Analytics />
      </body>
    </html>
  );
}
