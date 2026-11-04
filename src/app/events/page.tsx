import type { Metadata } from "next";
import { EventsClient } from "./events-client";
import { JsonLd } from "@/components/seo/json-ld";
import { getBreadcrumbSchema, getSportsEventSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "MMA Events & Fight Nights Mauritius | BFC Tickets",
  description:
    "Upcoming and past Battle For Champions (BFC) events in Mauritius. Check fight night dates, Phoenix Gymnasium venue info, ticket tiers, and bout schedules.",
  alternates: {
    canonical: "https://bfcsports.mu/events",
  },
  openGraph: {
    title: "MMA Events & Fight Nights Mauritius | BFC Tickets",
    description:
      "Upcoming and past Battle For Champions (BFC) events in Mauritius. Check fight night dates, Phoenix Gymnasium venue info, ticket tiers, and bout schedules.",
    url: "https://bfcsports.mu/events",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BFC Combat Sports Events Mauritius",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MMA Events & Fight Nights Mauritius | BFC Tickets",
    description:
      "Explore official Battle For Champions (BFC) events, ticket pricing, and schedule at Phoenix Gymnasium, Mauritius.",
    images: ["/assets/og-image.jpg"],
  },
};

export default function EventsPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Events", url: "/events" },
  ]);

  return (
    <>
      <JsonLd schema={[breadcrumbs, getSportsEventSchema()]} />
      <EventsClient />
    </>
  );
}
