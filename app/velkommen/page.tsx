import type { Metadata } from "next";
import HouseOfBrikClient from "../HouseOfBrikClient";

export const metadata: Metadata = {
  title: "Brætspil, hygge og nærvær i Lyngby | House of Brik",
  description: "Oplev House of Brik – en hyggelig brætspilscafé i Kongens Lyngby nær København. Et socialt samlingssted med brætspil, kortspil, kaffe og gode oplevelser for venner, par og familier.",
};

export default function VelkommenPage() {
  return <HouseOfBrikClient initialView="welcome" />;
}