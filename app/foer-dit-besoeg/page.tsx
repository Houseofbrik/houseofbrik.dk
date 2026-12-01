import type { Metadata } from "next";
import HouseOfBrikClient from "../HouseOfBrikClient";

export const metadata: Metadata = {
  title: "Før dit besøg | Brætspilscafé i Lyngby | House of Brik",
  description: "Leder du efter hyggelige indendørs aktiviteter nær København? Se, hvordan House of Brik i Kongens Lyngby fungerer, og planlæg en hyggelig dag med brætspil, venner og familie.",
};

export default function FoerDitBesoegPage() {
  return <HouseOfBrikClient initialView="praktisk" />;
}