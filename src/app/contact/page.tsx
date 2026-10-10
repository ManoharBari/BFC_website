import type { Metadata } from "next";
import { ContactClient } from "./contact-client";

export const metadata: Metadata = {
  title: "Contact & Get Involved",
  description:
    "Compete, partner, sponsor or cover BFC. Get in touch with Battle For Champions.",
  openGraph: {
    title: "Contact & Get Involved | Battle For Champions",
    description:
      "Compete, partner, sponsor or cover BFC. Get in touch with Battle For Champions.",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
