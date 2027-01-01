import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "House of Brik",
  robots: { index: false, follow: true },
};

import Home from "../../HouseOfBrikClientEN";

export default function Page() {
  return <Home initialView="home" />;
}
