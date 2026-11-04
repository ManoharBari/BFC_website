import type { Metadata } from "next";
import { PricingClient } from "./pricing-client";

export const metadata: Metadata = {
  title: "Tickets & Academy Pricing | Battle For Champions BFC",
  description:
    "Official Battle For Champions ticket tiers and academy membership access for combat athletes, teams, and fans in Mauritius.",
  alternates: {
    canonical: "https://bfcsports.mu/pricing",
  },
  openGraph: {
    title: "Tickets & Academy Pricing | Battle For Champions BFC",
    description:
      "Official Battle For Champions ticket tiers and academy membership access for combat athletes, teams, and fans in Mauritius.",
    url: "https://bfcsports.mu/pricing",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BFC Pricing and Tickets Mauritius",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tickets & Academy Pricing | Battle For Champions BFC",
    description:
      "Official ticket tiers and fighter registration plans for Battle For Champions Mauritius.",
    images: ["/assets/og-image.jpg"],
  },
};

export default function PricingPage() {
  return <PricingClient />;
}
