import type { Metadata } from "next";
import HouseOfBrikClient from "./HouseOfBrikClient";

export const metadata: Metadata = {
  title: "Oplevelser og aktiviteter i Lyngby | House of Brik – Brætspilscafé",
  description: "Hvad kan man lave i Lyngby? Oplev House of Brik – en hyggelig brætspilscafé (board game café) nær København og DTU. Sjove indendørs aktiviteter, sociale oplevelser, brætspil, kaffe, dates, familiehygge og oplevelser med venner. Også på regnvejrsdage.",
};

export default function Page() {
  return <HouseOfBrikClient />;
}