import type { Metadata } from "next";
import HouseOfBrikClient from "../../HouseOfBrikClient";

export const metadata: Metadata = {
  alternates: {"canonical": "https://www.houseofbrik.dk/velkommen", "languages": {"da": "https://www.houseofbrik.dk/velkommen", "en": "https://www.houseofbrik.dk/en/welcome", "x-default": "https://www.houseofbrik.dk/velkommen"}},
  title: "Hyggelig café og unikke oplevelser i Lyngby | House of Brik",
  description: "Leder du efter en hyggelig café i Kongens Lyngby eller en anderledes caféoplevelse nær København og DTU? House of Brik er et socialt samlingssted med brætspil, kortspil, god kaffe, hygge og nærvær. En unik caféoplevelse for venner, par, familier og studerende.",
};

export default function VelkommenPage() {
  return <HouseOfBrikClient initialView="welcome" />;
}