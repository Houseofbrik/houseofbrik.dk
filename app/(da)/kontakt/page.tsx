import type { Metadata } from "next";
import HouseOfBrikClient from "../../HouseOfBrikClient";

export const metadata: Metadata = {
  alternates: {"canonical": "https://www.houseofbrik.dk/kontakt", "languages": {"da": "https://www.houseofbrik.dk/kontakt", "en": "https://www.houseofbrik.dk/en/contact", "x-default": "https://www.houseofbrik.dk/kontakt"}},
  title: "Find House of Brik | Oplevelser i Kongens Lyngby",
  description: "Besøg House of Brik på Likørstræde 3 i Kongens Lyngby. En brætspilscafé og social oplevelsesdestination i Lyngby centrum, tæt på Lyngby Station og DTU. Oplevelser og indendørs aktiviteter i Nordsjælland nær København. Se adresse, åbningstider og find vej.",
};

export default function KontaktPage() {
  return <HouseOfBrikClient initialView="findos" />;
}