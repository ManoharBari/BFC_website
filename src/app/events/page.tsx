import type { Metadata } from "next";
import { EventsClient } from "./events-client";

export const metadata: Metadata = {
  title: "Events | Battle For Champions (BFC)",
  description:
    "Explore Battle For Champions events — Upcoming fight cards, past championship editions, official ticket tiers, and group & academy sales.",
  openGraph: {
    title: "Events | Battle For Champions",
    description:
      "Explore Battle For Champions events — Upcoming fight cards, past championship editions, official ticket tiers, and group & academy sales.",
  },
};

export default function EventsPage() {
  return <EventsClient />;
}
