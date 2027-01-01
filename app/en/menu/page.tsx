import type { Metadata } from "next";

export const metadata: Metadata = {
  "title": "Café Menu, Coffee & Snacks in Lyngby | House of Brik",
  "description": "Explore the House of Brik café menu in Kongens Lyngby. Enjoy coffee, sandwiches, cold drinks, cakes and snacks with or without playing board games.",
  "alternates": {
    "canonical": "https://www.houseofbrik.dk/en/menu",
    "languages": {
      "da": "https://www.houseofbrik.dk/menu",
      "en": "https://www.houseofbrik.dk/en/menu",
      "x-default": "https://www.houseofbrik.dk/menu"
    }
  },
  "openGraph": {
    "title": "Café Menu, Coffee & Snacks in Lyngby | House of Brik",
    "description": "Explore the House of Brik café menu in Kongens Lyngby. Enjoy coffee, sandwiches, cold drinks, cakes and snacks with or without playing board games.",
    "url": "https://www.houseofbrik.dk/en/menu",
    "siteName": "House of Brik",
    "locale": "en_GB",
    "type": "website"
  }
};

import Home from "../../HouseOfBrikClientEN";

export default function Page() {
  return <Home initialView="menu" />;
}
