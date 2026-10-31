import type { Metadata } from "next";
import { MediaClient } from "./media-client";

export const metadata: Metadata = {
  title: "Media —  | Battle For Champions (BFC)",
  description:
    "Official Battle For Champions fight highlights, press conferences, photo galleries, and video features.",
  openGraph: {
    title: "Media | Battle For Champions",
    description:
      "Official Battle For Champions fight highlights, press conferences, photo galleries, and video features.",
  },
};

export default function MediaPage() {
  return <MediaClient />;
}
