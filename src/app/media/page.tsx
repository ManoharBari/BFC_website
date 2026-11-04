import type { Metadata } from "next";
import { MediaClient } from "./media-client";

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

export default function MediaPage() {
  return <MediaClient />;
}
