import type { Metadata } from "next";

export const metadata: Metadata = {
  "title": "Board Game Café & Things to Do in Lyngby | House of Brik",
  "description": "Discover House of Brik, a cosy board game café near Copenhagen and DTU. Enjoy board games, coffee, indoor activities, dates and time with friends and family.",
  "alternates": {
    "canonical": "https://www.houseofbrik.dk/en",
    "languages": {
      "da": "https://www.houseofbrik.dk",
      "en": "https://www.houseofbrik.dk/en",
      "x-default": "https://www.houseofbrik.dk"
    }
  },
  "openGraph": {
    "title": "Board Game Café & Things to Do in Lyngby | House of Brik",
    "description": "Discover House of Brik, a cosy board game café near Copenhagen and DTU. Enjoy board games, coffee, indoor activities, dates and time with friends and family.",
    "url": "https://www.houseofbrik.dk/en",
    "siteName": "House of Brik",
    "locale": "en_GB",
    "type": "website"
  }
};

import Home from "../HouseOfBrikClientEN";

export default function Page() {
  return <Home initialView="home" />;
}
