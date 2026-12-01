import type { Metadata } from "next";
import HouseOfBrikClient from "./HouseOfBrikClient";

export const metadata: Metadata = {
  title: "Brætspilscafé i Kongens Lyngby | House of Brik",
  description: "Besøg House of Brik – en hyggelig brætspilscafé (board game café) i Lyngby nær København. Nyd brætspil, kaffe, hygge og sociale aktiviteter med venner og familie.",
};

export default function Page() {
  return <HouseOfBrikClient />;
}