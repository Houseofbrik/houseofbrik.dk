import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { Analytics } from "@vercel/analytics/react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: "Oplevelser og brætspilscafé i Kongens Lyngby | House of Brik",
  description: "Leder du efter sjove oplevelser og indendørs aktiviteter i Lyngby? Oplev House of Brik – en social brætspilscafé (board game café) nær København og DTU. Perfekt til dates, familiehygge, venner, studerende, firmaarrangementer og teambuilding. Vi tilbyder også studierabat.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
 return (
  <html
     lang="da"
    className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
  >
    <body className="min-h-full flex flex-col">
      {children}
       <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CafeOrCoffeeShop",
name: "House of Brik",
alternateName: "House of Brick",
url: "https://www.houseofbrik.dk",
              amenityFeature: [
  {
    "@type": "LocationFeatureSpecification",
    name: "Brætspil og kortspil",
    value: true,
  },
  {
    "@type": "LocationFeatureSpecification",
    name: "Sociale spiloplevelser for venner, par og familier",
    value: true,
  },
  {
    "@type": "LocationFeatureSpecification",
    name: "Indendørs aktiviteter",
    value: true,
  },
],
description: "House of Brik er en moderne brætspilscafé (board game café) og social oplevelsesdestination i Kongens Lyngby nær København og DTU. Her mødes venner, par, familier og studerende til brætspil, kortspil, hygge, kaffe, indendørs aktiviteter og sociale oplevelser i en afslappet loungestemning. House of Brik tilbyder også gruppeaktiviteter, firmaarrangementer, teambuilding og studierabat.",
                address: {
                "@type": "PostalAddress",
                streetAddress: "Likørstræde 3",
                postalCode: "2800",
                addressLocality: "Kongens Lyngby",
                addressCountry: "DK",
              },
            }),
          }}
        />
      <Analytics />
    </body>
  </html>
);
}