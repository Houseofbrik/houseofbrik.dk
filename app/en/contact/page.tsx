import type { Metadata } from "next";

export const metadata: Metadata = {
  "title": "Location & Opening Hours in Lyngby | House of Brik",
  "description": "Find House of Brik at Likørstræde 3 in Kongens Lyngby, near Lyngby Station, DTU and Copenhagen. See opening hours, contact details and directions.",
  "alternates": {
    "canonical": "https://www.houseofbrik.dk/en/contact",
    "languages": {
      "da": "https://www.houseofbrik.dk/kontakt",
      "en": "https://www.houseofbrik.dk/en/contact",
      "x-default": "https://www.houseofbrik.dk/kontakt"
    }
  },
  "openGraph": {
    "title": "Location & Opening Hours in Lyngby | House of Brik",
    "description": "Find House of Brik at Likørstræde 3 in Kongens Lyngby, near Lyngby Station, DTU and Copenhagen. See opening hours, contact details and directions.",
    "url": "https://www.houseofbrik.dk/en/contact",
    "siteName": "House of Brik",
    "locale": "en_GB",
    "type": "website"
  }
};

import Home from "../../HouseOfBrikClientEN";

export default function Page() {
  return <Home initialView="findos" />;
}
