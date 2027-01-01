import type { Metadata } from "next";

export const metadata: Metadata = {
  "title": "Board Games, Coffee & Danish Hygge in Lyngby | House of Brik",
  "description": "Discover a welcoming board game café in Kongens Lyngby near Copenhagen and DTU. Enjoy modern board games, card games, coffee and quality time together.",
  "alternates": {
    "canonical": "https://www.houseofbrik.dk/en/welcome",
    "languages": {
      "da": "https://www.houseofbrik.dk/velkommen",
      "en": "https://www.houseofbrik.dk/en/welcome",
      "x-default": "https://www.houseofbrik.dk/velkommen"
    }
  },
  "openGraph": {
    "title": "Board Games, Coffee & Danish Hygge in Lyngby | House of Brik",
    "description": "Discover a welcoming board game café in Kongens Lyngby near Copenhagen and DTU. Enjoy modern board games, card games, coffee and quality time together.",
    "url": "https://www.houseofbrik.dk/en/welcome",
    "siteName": "House of Brik",
    "locale": "en_GB",
    "type": "website"
  }
};

import Home from "../../HouseOfBrikClientEN";

export default function Page() {
  return <Home initialView="welcome" />;
}
