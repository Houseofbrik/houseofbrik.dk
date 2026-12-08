import type { Metadata } from "next";
import HouseOfBrikClient from "../HouseOfBrikClient";

export const metadata: Metadata = {
  title: "Firmaarrangementer og teambuilding i Lyngby | House of Brik",
  description: "Hold dit næste firmaevent, personalearrangement, reception eller netværksarrangement hos House of Brik i Kongens Lyngby. Anderledes teambuilding nær København og Nordsjælland med brætspil, sociale gruppeaktiviteter, kollegahygge og after work. En unik oplevelse til firmaudflugter og sociale firmaarrangementer.",
};

export default function EventsPage() {
  return <HouseOfBrikClient initialView="events" />;
}