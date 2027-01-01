import type { Metadata } from "next";

export const metadata: Metadata = {
  "title": "Corporate Events & Team Building near Copenhagen | House of Brik",
  "description": "Host your next corporate event, reception, networking event or team gathering at House of Brik in Lyngby. Discover a relaxed social venue near Copenhagen.",
  "alternates": {
    "canonical": "https://www.houseofbrik.dk/en/events",
    "languages": {
      "da": "https://www.houseofbrik.dk/events",
      "en": "https://www.houseofbrik.dk/en/events",
      "x-default": "https://www.houseofbrik.dk/events"
    }
  },
  "openGraph": {
    "title": "Corporate Events & Team Building near Copenhagen | House of Brik",
    "description": "Host your next corporate event, reception, networking event or team gathering at House of Brik in Lyngby. Discover a relaxed social venue near Copenhagen.",
    "url": "https://www.houseofbrik.dk/en/events",
    "siteName": "House of Brik",
    "locale": "en_GB",
    "type": "website"
  }
};

import Home from "../../HouseOfBrikClientEN";

export default function Page() {
  return <Home initialView="events" />;
}
