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
  title: "Board Game Café in Kongens Lyngby | House of Brik",
  description: "Looking for fun indoor activities in Lyngby? Discover House of Brik, a social board game café near Copenhagen and DTU. Ideal for dates, families, friends, students, corporate events and team building. Student discounts available.",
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
     lang="en"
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
    name: "Board games and card games",
    value: true,
  },
  {
    "@type": "LocationFeatureSpecification",
    name: "Social gaming experiences for friends, couples and families",
    value: true,
  },
  {
    "@type": "LocationFeatureSpecification",
    name: "Indoor activities",
    value: true,
  },
],
description: "House of Brik is a modern board game café and social destination in Kongens Lyngby near Copenhagen and DTU. Friends, couples, families and students meet for board games, card games, Danish hygge, coffee and indoor activities in a relaxed lounge atmosphere. House of Brik also offers group activities, corporate events, team building and student discounts.",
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