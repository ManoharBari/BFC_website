import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3, MapPin, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AthleteCard, BoutCard, PageHero, Section, SectionHeading } from "@/components/bfc/site";
import {
  athletes as fallbackAthletes,
  bouts as fallbackBouts,
  event as fallbackEvent,
  images,
  mediaItems as fallbackMediaItems,
  results as fallbackResults,
} from "@/lib/bfc-data";
import { QuickFacts } from "@/components/bfc/quick-facts";
import { JsonLd } from "@/components/seo/json-ld";
import { getBreadcrumbSchema, getSportsEventSchema } from "@/lib/schema";
import { client } from "@/sanity/client";
import {
  ATHLETES_QUERY,
  BOUTS_QUERY,
  EVENT_QUERY,
  MEDIA_QUERY,
  RESULTS_QUERY,
} from "@/sanity/queries";
import {
  adaptAthlete,
  adaptBout,
  adaptEvent,
  adaptMediaItem,
  adaptResult,
} from "@/sanity/adapters";

export const metadata: Metadata = {
  title: "BFC 2026 Fight Night Mauritius | Phoenix Gymnasium",
  description:
    "Official BFC 2026 fight event at Phoenix Gymnasium, Mauritius. Full MMA fight card, bout results, fighter rosters, tickets and event media.",
  alternates: {
    canonical: "https://bfcsports.mu/events/bfc-2026",
  },
  openGraph: {
    title: "BFC 2026 Fight Night Mauritius | Phoenix Gymnasium",
    description:
      "Official BFC 2026 fight event at Phoenix Gymnasium, Mauritius. Full MMA fight card, bout results, fighter rosters, tickets and event media.",
    url: "https://bfcsports.mu/events/bfc-2026",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BFC 2026 Fight Night Mauritius at Phoenix Gymnasium",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BFC 2026 Fight Night Mauritius | Phoenix Gymnasium",
    description:
      "Official BFC 2026 fight event at Phoenix Gymnasium, Mauritius. Full MMA fight card, bout results, and tickets.",
    images: ["/assets/og-image.jpg"],
  },
};

const tabs = [
  ["overview", "Overview"],
  ["fight-card", "Fight card"],
  ["results", "Results"],
  ["athletes", "Athletes"],
  ["media", "Photos & videos"],
];

export default async function EventBFC2026Page() {
  const [sanityEvent, sanityBouts, sanityResults, sanityAthletes, sanityMedia] =
    await Promise.all([
      client.fetch(EVENT_QUERY, { slug: "bfc-2026" }).catch(() => null),
      client.fetch(BOUTS_QUERY).catch(() => []),
      client.fetch(RESULTS_QUERY).catch(() => []),
      client.fetch(ATHLETES_QUERY).catch(() => []),
      client.fetch(MEDIA_QUERY).catch(() => []),
    ]);

  const eventData = sanityEvent ? adaptEvent(sanityEvent) : fallbackEvent;
  const boutsList =
    Array.isArray(sanityBouts) && sanityBouts.length > 0
      ? sanityBouts.map((b, i) => adaptBout(b, i))
      : fallbackBouts;
  const resultsList =
    Array.isArray(sanityResults) && sanityResults.length > 0
      ? sanityResults.map((r, i) => adaptResult(r, i))
      : fallbackResults;
  const athletesList =
    Array.isArray(sanityAthletes) && sanityAthletes.length > 0
      ? sanityAthletes.map((a, i) => adaptAthlete(a, i))
      : fallbackAthletes;
  const mediaList =
    Array.isArray(sanityMedia) && sanityMedia.length > 0
      ? sanityMedia.map((m, i) => adaptMediaItem(m, i))
      : fallbackMediaItems;

  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Events", url: "/events" },
    { name: "BFC 2026", url: "/events/bfc-2026" },
  ]);

  return (
    <>
      <JsonLd schema={[breadcrumbs, getSportsEventSchema()]} />
      <PageHero
        label={eventData.name}
        title={
          <>
            Battle For
            <br />
            <span className="text-primary">Champions</span>
          </>
        }
        image={images.heroImage}
        mobileImage={images.heroMobileImage}
      />
      <nav className="sticky top-20 z-20 border-b border-border bg-surface-deep/95 backdrop-blur-md">
        <div className="no-scrollbar mx-auto flex max-w-7xl gap-4 sm:gap-6 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {tabs.map(([id, l]) => (
            <a
              key={id}
              href={`#${id}`}
              className="whitespace-nowrap text-[11px] font-black uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
            >
              {l}
            </a>
          ))}
        </div>
      </nav>
      <section id="overview" className="py-12 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_.8fr] lg:px-8">
          <div>
            <SectionHeading label="Event overview" title="One arena. Multiple disciplines." />
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
              BFC 2026 brings together MMA, Brazilian Jiu-Jitsu and Muay Thai athletes from across Mauritius for
              one night of championship competition at Phoenix Gymnasium.
            </p>
          </div>
          <div>
            <QuickFacts />
          </div>
        </div>
      </section>
      <section id="fight-card" className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Fight card"
            title="The bouts"
            action={
              <Button asChild variant="fightOutline" size="fight">
                <Link href="/fight-card">
                  Full fight card <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            }
          />
          <div className="grid gap-6 md:grid-cols-2">
            {boutsList.slice(0, 4).map((b) => (
              <BoutCard key={b.left} bout={b} detailed />
            ))}
          </div>
        </div>
      </section>
      <section id="results" className="bg-surface-deep py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading label="Results" title="Results" />
          <div className="grid gap-4 md:grid-cols-2">
            {resultsList.map((r) => (
              <div key={r.winner} className="border border-border bg-surface-raised p-5 sm:p-6">
                <p className="text-[10px] font-black uppercase tracking-[0.28em] text-primary">{r.segment}</p>
                <p className="mt-2.5 font-display text-2xl sm:text-3xl font-black uppercase break-words">
                  {r.winner} <span className="text-muted-foreground">def.</span> {r.loser}
                </p>
                <p className="mt-2 text-xs font-bold uppercase text-muted-foreground">
                  {r.method} · {r.time}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="athletes" className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading label="Athlete profiles" title="On the card" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {athletesList.map((a) => (
              <AthleteCard key={a.slug} athlete={a} />
            ))}
          </div>
        </div>
      </section>
      <Section className="bg-card-light text-card-light-foreground pb-24 sm:pb-36">
        <div id="media" />
        <SectionHeading light label="Photos · Videos · Highlights" title="Event media" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {mediaList.map((m) => (
            <div key={m.title} className="group relative aspect-[4/5] overflow-hidden">
              <img
                src={m.image}
                alt={m.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-deep to-transparent" />
              <div className="absolute bottom-0 p-4 sm:p-5">
                <p className="flex items-center gap-2 text-[10px] font-black uppercase text-primary">
                  {m.kind === "Video" ? <Play className="h-3 w-3" fill="currentColor" /> : null}
                  {m.kind}
                </p>
                <p className="mt-1 font-display text-xl sm:text-2xl font-black uppercase leading-none break-words">{m.title}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
