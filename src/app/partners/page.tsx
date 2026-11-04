import type { Metadata } from "next";
import { PartnersClient } from "./partners-client";

export const metadata: Metadata = {
  title: "Partners & Sponsors | Battle For Champions Mauritius",
  description:
    "Partner with Battle For Champions (BFC), sanctioned by GAMMA Mauritius & MBJJF. Explore sponsorship packages, academy alliances, and combat sports reach.",
  alternates: {
    canonical: "https://bfcsports.mu/partners",
  },
  openGraph: {
    title: "Partners & Sponsors | Battle For Champions Mauritius",
    description:
      "Partner with Battle For Champions (BFC), sanctioned by GAMMA Mauritius & MBJJF. Explore sponsorship packages, academy alliances, and combat sports reach.",
    url: "https://bfcsports.mu/partners",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BFC Partners and Sponsors Mauritius",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Partners & Sponsors | Battle For Champions Mauritius",
    description:
      "Explore official corporate partnerships, sanctioning bodies, and sponsorship opportunities with Battle For Champions.",
    images: ["/assets/og-image.jpg"],
  },
};

export default function PartnersPage() {
  return <PartnersClient />;
}
