import type { Metadata } from "next";
import { AboutClient } from "./about-client";

export const metadata: Metadata = {
  title: "About Us | Battle For Champions (BFC)",
  description:
    "Learn about Battle For Champions (BFC) — our story, team, testimonials, and the mission driving combat sports in Mauritius.",
  openGraph: {
    title: "About Us | Battle For Champions",
    description:
      "Learn about Battle For Champions (BFC) — our story, team, testimonials, and the mission driving combat sports in Mauritius.",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
