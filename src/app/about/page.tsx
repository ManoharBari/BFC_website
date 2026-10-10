import type { Metadata } from "next";
import { Eye, Target } from "lucide-react";
import { PageHero, Section, SectionHeading } from "@/components/bfc/site";
import { images } from "@/lib/bfc-data";

export const metadata: Metadata = {
  title: "About BFC",
  description:
    "The battle begins — BFC showcases athletic excellence, discipline and the competitive spirit of martial arts in Mauritius.",
  openGraph: {
    title: "About BFC | Battle For Champions",
    description:
      "The battle begins — BFC showcases athletic excellence, discipline and the competitive spirit of martial arts in Mauritius.",
  },
};

const values = [
  ["01", "Discipline", "Success starts with the work nobody sees."],
  ["02", "Respect", "For the opponent, the team and the sport."],
  ["03", "Determination", "Keep pushing when the easy option is to stop."],
  ["04", "Competition", "Challenge yourself. Test your limits."],
  ["05", "Community", "The sport grows when we grow together."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About BFC"
        title={
          <>
            The battle
            <br />
            <span className="text-primary">begins</span>
          </>
        }
        image={images.trainingImage}
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <img
            src={images.actionImage}
            alt="BFC athletes competing"
            loading="lazy"
            className="h-full min-h-80 w-full object-cover"
          />
          <div className="space-y-5 border-l-2 border-primary pl-6 text-muted-foreground md:pl-10">
            <p className="text-xl font-semibold leading-relaxed text-foreground">
              Battle For Champions is a dynamic combat sports event created to showcase athletic excellence,
              discipline, determination, and the competitive spirit of martial arts.
            </p>
            <p>
              Bringing together athletes from different combat sports disciplines, BFC creates a platform for
              competitors to challenge themselves, represent their clubs and teams, and pursue the title of
              champion.
            </p>
            <p>
              Organised in collaboration with key stakeholders within the Mauritian combat sports community, BFC
              aims to contribute to the growth and development of combat sports while creating an exciting
              experience for athletes, supporters, and fans.
            </p>
          </div>
        </div>
      </Section>
      <Section className="border-y border-border bg-surface-deep">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            [
              Target,
              "Our mission",
              "To provide a professional, safe and exciting platform where Mauritian combat sports athletes can compete, grow and be recognised.",
            ],
            [
              Eye,
              "Our vision",
              "To become the leading combat sports championship in the Indian Ocean region — where local talent rises to international level.",
            ],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof Target;
            return (
              <div key={t as string} className="border border-border bg-surface-raised p-6 sm:p-8 md:p-12 shadow-sm">
                <I className="h-8 w-8 sm:h-9 sm:w-9 text-primary" />
                <h2 className="mt-4 sm:mt-6 text-3xl sm:text-5xl break-words">{t as string}</h2>
                <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground">{d as string}</p>
              </div>
            );
          })}
        </div>
      </Section>
      <Section>
        <SectionHeading label="Our values" title="What we fight for." />
        <div className="grid border-l border-t border-border grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {values.map(([n, t, d]) => (
            <div key={t} className="min-h-48 sm:min-h-56 border-b border-r border-border p-5 sm:p-6">
              <span className="font-display text-2xl sm:text-3xl font-black text-primary">{n}</span>
              <h3 className="mt-6 sm:mt-10 text-xl sm:text-2xl break-words">{t}</h3>
              <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
