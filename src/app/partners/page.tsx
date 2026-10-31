import type { Metadata } from "next";
import { PartnersClient } from "./partners-client";

export const metadata: Metadata = {
  title: "Partners & Sponsors | Battle For Champions (BFC)",
  description:
    "Explore Battle For Champions partnerships — Sanctioning organisations, commercial sponsors, and sponsorship opportunities.",
  openGraph: {
    title: "Partners & Sponsors | Battle For Champions",
    description:
      "Explore Battle For Champions partnerships — Sanctioning organisations, commercial sponsors, and sponsorship opportunities.",
  },
};

export default function PartnersPage() {
  return <PartnersClient />;
}
