import type { Metadata } from "next";
import { ContactClient } from "./contact-client";
import { JsonLd } from "@/components/seo/json-ld";
import { getBreadcrumbSchema, getContactPageSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact BFC Mauritius | Fighter & Event Inquiries",
  description:
    "Get in touch with Battle For Champions (BFC). Athlete registrations, sponsorship inquiries, press accreditation, and venue details at Phoenix Gymnasium.",
  alternates: {
    canonical: "https://bfcsports.mu/contact",
  },
  openGraph: {
    title: "Contact BFC Mauritius | Fighter & Event Inquiries",
    description:
      "Get in touch with Battle For Champions (BFC). Athlete registrations, sponsorship inquiries, press accreditation, and venue details at Phoenix Gymnasium.",
    url: "https://bfcsports.mu/contact",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Battle For Champions Mauritius",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact BFC Mauritius | Fighter & Event Inquiries",
    description:
      "Athlete registrations, sponsorship inquiries, and event questions for Battle For Champions Mauritius.",
    images: ["/assets/og-image.jpg"],
  },
};

export default function ContactPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact" },
  ]);

  return (
    <>
      <JsonLd schema={[breadcrumbs, getContactPageSchema()]} />
      <ContactClient />
    </>
  );
}
