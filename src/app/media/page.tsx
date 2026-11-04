import type { Metadata } from "next";
import { MediaClient } from "./media-client";
import { JsonLd } from "@/components/seo/json-ld";
import { getBreadcrumbSchema, getVideoObjectSchema } from "@/lib/schema";
import { client } from "@/sanity/client";
import { MEDIA_QUERY } from "@/sanity/queries";
import { adaptMediaCard } from "@/sanity/adapters";

export const metadata: Metadata = {
  title: "Fight Videos & Highlights Mauritius | BFC Media Hub",
  description:
    "Watch official Battle For Champions (BFC) fight highlights, knockout replays, fighter interviews, and behind-the-scenes combat action in Mauritius.",
  alternates: {
    canonical: "https://bfcsports.mu/media",
  },
  openGraph: {
    title: "Fight Videos & Highlights Mauritius | BFC Media Hub",
    description:
      "Watch official Battle For Champions (BFC) fight highlights, knockout replays, fighter interviews, and behind-the-scenes combat action in Mauritius.",
    url: "https://bfcsports.mu/media",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BFC Media Highlights and Videos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fight Videos & Highlights Mauritius | BFC Media Hub",
    description:
      "Watch official Battle For Champions fight highlights, press conferences, and video features in Mauritius.",
    images: ["/assets/og-image.jpg"],
  },
};

export default async function MediaPage() {
  const sanityMedia = await client.fetch(MEDIA_QUERY).catch(() => []);
  const initialMedia =
    Array.isArray(sanityMedia) && sanityMedia.length > 0
      ? sanityMedia.map((m, i) => adaptMediaCard(m, i))
      : undefined;

  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Media", url: "/media" },
  ]);

  const highlightVideo = getVideoObjectSchema({
    title: "Battle For Champions (BFC) 2026 Official Highlights",
    description:
      "Championship knockouts, submissions, and octagon action from Battle For Champions at Phoenix Gymnasium, Mauritius.",
    uploadDate: "2026-06-28T12:00:00+04:00",
  });

  return (
    <>
      <JsonLd schema={[breadcrumbs, highlightVideo]} />
      <MediaClient initialMedia={initialMedia} />
    </>
  );
}
