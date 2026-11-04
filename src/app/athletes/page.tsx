import type { Metadata } from "next";
import { AthletesClient } from "./athletes-client";
import { JsonLd } from "@/components/seo/json-ld";
import { getBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "MMA & BJJ Fighter Roster Mauritius | BFC Athletes",
  description:
    "Browse official Battle For Champions (BFC) athlete profiles, fight records, weight divisions, and title contenders across Mauritius & the Indian Ocean.",
  alternates: {
    canonical: "https://bfcsports.mu/athletes",
  },
  openGraph: {
    title: "MMA & BJJ Fighter Roster Mauritius | BFC Athletes",
    description:
      "Browse official Battle For Champions (BFC) athlete profiles, fight records, weight divisions, and title contenders across Mauritius & the Indian Ocean.",
    url: "https://bfcsports.mu/athletes",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BFC Fighters Roster Mauritius",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MMA & BJJ Fighter Roster Mauritius | BFC Athletes",
    description:
      "Explore official Battle For Champions fighter profiles, records, and statistics across Mauritius.",
    images: ["/assets/og-image.jpg"],
  },
};

export default function AthletesPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Athletes", url: "/athletes" },
  ]);

  return (
    <>
      <JsonLd schema={breadcrumbs} />
      <AthletesClient />
    </>
  );
}
