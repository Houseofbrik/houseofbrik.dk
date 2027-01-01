import type { Metadata } from "next";
import HouseOfBrikClient from "../../HouseOfBrikClient";

export const metadata: Metadata = {
  alternates: {"canonical": "https://www.houseofbrik.dk/menu", "languages": {"da": "https://www.houseofbrik.dk/menu", "en": "https://www.houseofbrik.dk/en/menu", "x-default": "https://www.houseofbrik.dk/menu"}},
  title: "Menukort, kaffe og caféhygge i Lyngby | House of Brik",
  description: "Se menukortet hos House of Brik i Kongens Lyngby nær DTU. Nyd god kaffe, sandwich, kolde drikke, snacks og søde fristelser. Kombinér din kaffepause med brætspil, hygge og en anderledes caféoplevelse nær København.",
};

export default function MenuPage() {
  return <HouseOfBrikClient initialView="menu" />;
}