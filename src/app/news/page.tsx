import type { Metadata } from "next";
import { NewsCard, PageHero, Section } from "@/components/bfc/site";
import { news } from "@/lib/bfc-data";

export const metadata: Metadata = {
  title: "News & Updates",
  description:
    "Latest BFC news — fight card announcements, athlete features, behind the scenes and event highlights.",
  openGraph: {
    title: "News & Updates | Battle For Champions",
    description:
      "Latest BFC news — fight card announcements, athlete features, behind the scenes and event highlights.",
  },
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        label="News & updates"
        title="Latest news"
        sub="Official announcements from BFC and our partners, including MBJJF."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {news.map((n) => (
            <NewsCard key={n.slug} item={n} />
          ))}
        </div>
      </Section>
    </>
  );
}
