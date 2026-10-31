import type { Metadata } from "next";
import { PricingClient } from "./pricing-client";

export const metadata: Metadata = {
  title: "Pricing & Plans | Battle For Champions (BFC)",
  description:
    "Official fighter and gym membership tiers — Starter, Pro, and Elite platform access for combat athletes, teams, and promotions.",
  openGraph: {
    title: "Pricing & Plans | Battle For Champions",
    description:
      "Official fighter and gym membership tiers — Starter, Pro, and Elite platform access for combat athletes, teams, and promotions.",
  },
};

export default function PricingPage() {
  return <PricingClient />;
}
