
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";

import { PublicSettingsProvider } from "@/components/layout/PublicSettingsProvider";

import "leaflet/dist/leaflet.css";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Gazelle Global Properties | Your Property. Our Commitment.",
    template: "%s | Gazelle Global Properties",
  },

  description:
    "Your trusted real estate partner in Bengaluru. Buy, sell, lease, rent, manage and verify properties with Gazelle Global Properties.",

  keywords: [
    "Gazelle Global Properties",
    "Real Estate Bengaluru",
    "Buy Properties Bengaluru",
    "Rent Properties Bengaluru",
    "Property Management",
    "Legal Property Verification",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <PublicSettingsProvider>
          {children}
        </PublicSettingsProvider>

        <Toaster
          position="top-right"
          richColors
          closeButton
        />
      </body>
    </html>
  );
}
