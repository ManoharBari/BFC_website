import type { Metadata } from "next";
import { PartnersClient } from "./partners-client";
import { JsonLd } from "@/components/seo/json-ld";
import { getBreadcrumbSchema, getPartnersItemListSchema } from "@/lib/schema";
import { client } from "@/sanity/client";
import { PARTNERS_QUERY } from "@/sanity/queries";
import { partners as fallbackPartners } from "@/lib/bfc-data";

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

export default async function PartnersPage() {
  const sanityPartners = await client.fetch(PARTNERS_QUERY).catch(() => []);
  const initialPartners =
    Array.isArray(sanityPartners) && sanityPartners.length > 0
      ? sanityPartners.map((p: any) => ({
          name: p.name || "Partner",
          category: p.tier || "Official Sponsor",
        }))
      : undefined;

  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Partners", url: "/partners" },
  ]);

  const partnerListForSchema = initialPartners || fallbackPartners.map(p => ({ name: p.name, category: "Official Partner" }));

  return (
    <>
      <JsonLd schema={[breadcrumbs, getPartnersItemListSchema(partnerListForSchema)]} />
      <PartnersClient initialPartners={initialPartners} />
    </>
  );
}
