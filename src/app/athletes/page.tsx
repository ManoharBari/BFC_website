import type { Metadata } from "next";
import { AthleteCard, PageHero, Section } from "@/components/bfc/site";
import { athletes } from "@/lib/bfc-data";

export const metadata: Metadata = {
  title: "Athletes",
  description:
    "Meet the Battle For Champions athletes — MMA, BJJ and Muay Thai competitors from Mauritius.",
  openGraph: {
    title: "Athletes | Battle For Champions",
    description:
      "Meet the Battle For Champions athletes — MMA, BJJ and Muay Thai competitors from Mauritius.",
  },
};

export default function AthletesPage() {
  return (
    <>
      <PageHero
        label="Meet the athletes"
        title="Athletes"
        sub="The fighters who step into the BFC arena. Tap any athlete for their full profile."
      />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {athletes.map((a) => (
            <AthleteCard key={a.slug} athlete={a} />
          ))}
        </div>
      </Section>
    </>
  );
}
