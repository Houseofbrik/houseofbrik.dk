import type { Metadata } from "next";
import HouseOfBrikClient from "../HouseOfBrikClient";

export const metadata: Metadata = {
  alternates: {"canonical": "https://www.houseofbrik.dk", "languages": {"da": "https://www.houseofbrik.dk", "en": "https://www.houseofbrik.dk/en", "x-default": "https://www.houseofbrik.dk"}},
  title: "Oplevelser og aktiviteter i Lyngby | House of Brik – Brætspilscafé",
  description: "Hvad kan man lave i Lyngby? Oplev House of Brik – en hyggelig brætspilscafé (board game café) nær København og DTU. Sjove indendørs aktiviteter, sociale oplevelser, brætspil, kaffe, dates, familiehygge og oplevelser med venner. Også på regnvejrsdage.",
};

export default function Page() {
  return <HouseOfBrikClient />;
}