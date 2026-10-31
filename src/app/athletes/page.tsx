import type { Metadata } from "next";
import { AthletesClient } from "./athletes-client";

export const metadata: Metadata = {
  title: "Athletes | Battle For Champions (BFC)",
  description:
    "Explore Battle For Champions athletes — Active fighter roster, Hall of Fame inductees, official record book, and exclusive fighter stories.",
  openGraph: {
    title: "Athletes | Battle For Champions",
    description:
      "Explore Battle For Champions athletes — Active fighter roster, Hall of Fame inductees, official record book, and exclusive fighter stories.",
  },
};

export default function AthletesPage() {
  return <AthletesClient />;
}
