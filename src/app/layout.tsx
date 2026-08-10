import type { Metadata } from "next";
import React from "react";
import "./globals.css";
import { SALON_INFO } from "@/data/salonData";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: SALON_INFO.name,
  description: "Girls Corner Beauty Salon & Makeover Studio in Palakkad offers bridal makeup, hair styling, beauty treatments, saree draping, nail art, and certified beautician courses.",
  telephone: `+91 ${SALON_INFO.phone}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "16/22 (3), 1st Floor, NS Tower, Opp. Pazhayakotta Masjid",
    addressLocality: "Palakkad",
    addressRegion: "Kerala",
    postalCode: "678001",
    addressCountry: "IN",
  },
  url: "https://www.edveenamakupartistry.co.in",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:30",
      closes: "19:30",
    },
  ],
  sameAs: [
    "https://www.google.com/maps?cid=",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.edveenamakeupartistry.co.in"),
  title: "Girls Corner Beauty Salon & Bridal Makeup Studio | Palakkad",
  description:
    "Girls Corner Beauty Salon & Makeover Studio in Palakkad. Bridal makeup, hair styling, beauty treatments, saree draping, nail art, and beautician academy courses.",
  keywords: [
    "Beauty Salon Palakkad",
    "Bridal Makeup Palakkad",
    "Makeover Studio Palakkad",
    "Beautician Academy Palakkad",
    "Hair Styling Palakkad",
  ],
  alternates: {
    canonical: "https://www.edveenamakeupartistry.co.in",
  },
  openGraph: {
    title: "Girls Corner Beauty Salon & Bridal Makeup Studio | Palakkad",
    description:
      "Girls Corner Beauty Salon & Makeover Studio in Palakkad. Bridal makeup, hair styling, beauty treatments, saree draping, nail art, and beautician academy courses.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://www.edveenamakeupartistry.co.in/bridal-makeup-salon-palakkad-hero.jpeg",
        width: 1200,
        height: 630,
        alt: "Girls Corner Beauty Salon Bridal Makeup Studio Palakkad",
      },
    ],
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
