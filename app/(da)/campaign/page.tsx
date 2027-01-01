import type { Metadata } from "next";
import HouseOfBrikClient from "../../HouseOfBrikClient";

export const metadata: Metadata = {
  title: "House of Brik",
  robots: {
    index: false,
    follow: true,
  },
};

export default function CampaignPage() {
  return <HouseOfBrikClient />;
}