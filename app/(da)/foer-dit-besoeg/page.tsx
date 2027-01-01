import type { Metadata } from "next";
import HouseOfBrikClient from "../../HouseOfBrikClient";

export const metadata: Metadata = {
  alternates: {"canonical": "https://www.houseofbrik.dk/foer-dit-besoeg", "languages": {"da": "https://www.houseofbrik.dk/foer-dit-besoeg", "en": "https://www.houseofbrik.dk/en/before-your-visit", "x-default": "https://www.houseofbrik.dk/foer-dit-besoeg"}},
  title: "Studierabat, dates og sociale oplevelser i Lyngby | House of Brik",
  description: "Leder du efter en anderledes date i Lyngby, familieaktiviteter, hyggelige oplevelser for voksne eller sjove aktiviteter med venner? House of Brik er et socialt alternativ til biografen og tilbyder indendørs oplevelser nær København og DTU. Studerende får studierabat på Brik Tid ved fremvisning af studiekort. Se priser og planlæg dit besøg.",
};

export default function FoerDitBesoegPage() {
  return <HouseOfBrikClient initialView="praktisk" />;
}