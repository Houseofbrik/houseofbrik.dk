import type { Metadata } from "next";

export const metadata: Metadata = {
  "title": "Student Discounts & Indoor Activities in Lyngby | House of Brik",
  "description": "Plan your visit to House of Brik. Enjoy indoor activities, dates, board games and coffee near DTU and Copenhagen. Student discounts available with valid student ID.",
  "alternates": {
    "canonical": "https://www.houseofbrik.dk/en/before-your-visit",
    "languages": {
      "da": "https://www.houseofbrik.dk/foer-dit-besoeg",
      "en": "https://www.houseofbrik.dk/en/before-your-visit",
      "x-default": "https://www.houseofbrik.dk/foer-dit-besoeg"
    }
  },
  "openGraph": {
    "title": "Student Discounts & Indoor Activities in Lyngby | House of Brik",
    "description": "Plan your visit to House of Brik. Enjoy indoor activities, dates, board games and coffee near DTU and Copenhagen. Student discounts available with valid student ID.",
    "url": "https://www.houseofbrik.dk/en/before-your-visit",
    "siteName": "House of Brik",
    "locale": "en_GB",
    "type": "website"
  }
};

import Home from "../../HouseOfBrikClientEN";

export default function Page() {
  return <Home initialView="praktisk" />;
}
