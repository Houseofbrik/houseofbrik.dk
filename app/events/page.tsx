import type { Metadata } from "next";
import HouseOfBrikClient from "../HouseOfBrikClient";

export const metadata: Metadata = {
  title: "Firmaevents og sociale arrangementer i Lyngby | House of Brik",
  description: "Hold dit næste firmaevent, reception eller netværksarrangement hos House of Brik i Kongens Lyngby nær København. Hyggelige rammer med brætspil, samvær og sociale oplevelser.",
};

export default function EventsPage() {
  return <HouseOfBrikClient initialView="events" />;
}