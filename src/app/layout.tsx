import type { Metadata } from "next";
import React from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Girls Corner Beauty Salon & Makeover Studio",
  description: "Bridal makeovers, salon services, and beauty academy training in Palakkad.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          "--font-inter": "Inter, sans-serif",
          "--font-playfair": "Georgia, serif",
        } as React.CSSProperties}
      >
        {children}
      </body>
    </html>
  );
}
