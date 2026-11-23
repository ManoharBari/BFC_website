import type { Metadata } from "next";
import { AboutClient } from "./about-client";
import { JsonLd } from "@/components/seo/json-ld";
import { getBreadcrumbSchema, getOrganizationSchema, getAboutPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About BFC | Mauritius Combat Sports Championship",
  description:
    "Learn about Battle For Champions (BFC), Mauritius' sanctioned combat sports promotion. Our mission, leadership team, and sanctioning by GAMMA & MBJJF.",
  alternates: {
    canonical: "https://bfcsports.mu/about",
  },
  openGraph: {
    title: "About BFC | Mauritius Combat Sports Championship",
    description:
      "Learn about Battle For Champions (BFC), Mauritius' sanctioned combat sports promotion. Our mission, leadership team, and sanctioning by GAMMA & MBJJF.",
    url: "https://bfcsports.mu/about",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "About Battle For Champions Mauritius",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About BFC | Mauritius Combat Sports Championship",
    description:
      "Discover the mission, organizers, and sanctioning bodies powering Battle For Champions (BFC) across Mauritius and the Indian Ocean.",
    images: ["/assets/og-image.jpg"],
  },
};

export default function AboutPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
  ]);

  return (
    <>
      <JsonLd schema={[breadcrumbs, getOrganizationSchema(), getAboutPageSchema()]} />
      <AboutClient />
    </>
  );
}
