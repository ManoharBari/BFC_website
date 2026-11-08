import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, ChevronDown, Clock3, MapPin, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AthleteCard,
  BoutCard,
  BoutPhotoArea,
  NewsCard,
  PartnersBlock,
  ScrollReveal,
  Section,
  SectionHeading,
  TypingHeadline,
  darkBtnCls,
} from "@/components/bfc/site";
import { FAQSection } from "@/components/bfc/faq-section";
import { ArenaExperienceSection, TornEdgeBottom } from "@/components/bfc/arena-experience-section";
import { FeaturedNewsSection } from "@/components/bfc/featured-news-section";
import { TrendingAthletesCarousel } from "@/components/bfc/trending-athletes-carousel";
import { PartnersMarqueeSection } from "@/components/bfc/partners-marquee-section";
import { JsonLd } from "@/components/seo/json-ld";
import { getSportsEventSchema, getFAQPageSchema } from "@/lib/schema";
import {
  athletes as fallbackAthletes,
  bouts as fallbackBouts,
  event as fallbackEvent,
  faqList,
  images,
  results as fallbackResults,
} from "@/lib/bfc-data";
import { client } from "@/sanity/client";
import {
  ATHLETES_QUERY,
  BOUTS_QUERY,
  EVENT_QUERY,
  RESULTS_QUERY,
} from "@/sanity/queries";
import {
  adaptAthlete,
  adaptBout,
  adaptEvent,
  adaptResult,
} from "@/sanity/adapters";

export const metadata: Metadata = {
  title: "Battle For Champions | Mauritius MMA & Combat Sports",
  description:
    "Battle For Champions (BFC) is Mauritius' premier combat championship. Discover official fight cards, athlete rosters, tickets & results at Phoenix Gymnasium.",
  alternates: {
    canonical: "https://bfcsports.mu",
  },
  openGraph: {
    title: "Battle For Champions | Mauritius MMA & Combat Sports",
    description:
      "Battle For Champions (BFC) is Mauritius' premier combat championship. Discover official fight cards, athlete rosters, tickets & results at Phoenix Gymnasium.",
    url: "https://bfcsports.mu",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Battle For Champions Mauritius Combat Sports Arena",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Battle For Champions | Mauritius MMA & Combat Sports",
    description:
      "Battle For Champions (BFC) — Mauritius' premier combat championship: MMA, Muay Thai, BJJ at Phoenix Gymnasium.",
    images: ["/assets/og-image.jpg"],
  },
};

export default async function HomePage() {
  const [sanityEvent, sanityBouts, sanityAthletes, sanityResults] =
    await Promise.all([
      client.fetch(EVENT_QUERY, { slug: "bfc-2026" }).catch(() => null),
      client.fetch(BOUTS_QUERY).catch(() => []),
      client.fetch(ATHLETES_QUERY).catch(() => []),
      client.fetch(RESULTS_QUERY).catch(() => []),
    ]);

  const currentEvent = sanityEvent ? adaptEvent(sanityEvent) : fallbackEvent;
  const currentBouts =
    Array.isArray(sanityBouts) && sanityBouts.length > 0
      ? sanityBouts.map((b, i) => adaptBout(b, i))
      : fallbackBouts;
  const currentAthletes =
    Array.isArray(sanityAthletes) && sanityAthletes.length > 0
      ? sanityAthletes.map((a, i) => adaptAthlete(a, i))
      : fallbackAthletes;
  const currentResults =
    Array.isArray(sanityResults) && sanityResults.length > 0
      ? sanityResults.map((r, i) => adaptResult(r, i))
      : fallbackResults;

  const main = currentBouts[0]!;
  return (
    <>
      <JsonLd schema={[getSportsEventSchema(), getFAQPageSchema(faqList)]} />
      <section className="relative flex min-h-[90vh] sm:min-h-[850px] md:min-h-[950px] items-center overflow-hidden py-20 sm:py-28 md:py-36">
        <picture className="absolute inset-0 h-full w-full">
          <source media="(max-width: 767px)" srcSet={images.heroMobileImage} />
          <source media="(min-width: 768px)" srcSet={images.heroImage} />
          <img
            src={images.heroImage}
            alt="BFC fighters facing off inside the official cage in Mauritius"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            width={1920}
            height={1200}
            className="h-full w-full object-cover object-center brightness-95"
          />
        </picture>
        {/* Cinematic combat overlays: keeps fighters visible while elevating typography */}
        <div className="absolute inset-0 bg-gradient-to-b from-surface-deep/90 via-surface-deep/40 to-black/85 md:from-surface-deep/75 md:via-surface-deep/30 md:to-black/80" />
        <div className="absolute inset-0 bg-radial-[at_50%_45%] from-transparent via-black/25 to-black/75" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="reveal mb-3 sm:mb-4 inline-flex items-center justify-center gap-2 border border-primary/40 bg-black/50 px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.25em] text-primary backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="inline-block h-0 w-0 border-b-[6px] border-b-primary border-l-[3.5px] border-l-transparent border-r-[3.5px] border-r-transparent"
            />
            {currentEvent.name} · Mauritius · MMA · BJJ · Muay Thai
          </p>
          <h1 className="reveal reveal-delay mx-auto max-w-5xl text-4xl xs:text-5xl sm:text-7xl md:text-8xl lg:text-[9.5rem] leading-[0.84] break-words drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
            Battle For
            <br />
            <span className="text-primary">Champions</span>
          </h1>
          <div className="mt-4 sm:mt-6">
            <TypingHeadline className="font-display text-base xs:text-lg sm:text-xl md:text-3xl font-bold uppercase text-championship drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]" />
          </div>
          <div className="mx-auto mt-6 sm:mt-7 flex max-w-2xl flex-wrap items-center justify-center gap-x-4 sm:gap-x-7 gap-y-2 sm:gap-y-3 border-y border-foreground/20 bg-black/35 px-3 py-3 sm:py-4 text-[11px] sm:text-xs font-bold uppercase backdrop-blur-xs">
            <span className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-championship" /> {currentEvent.date}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-championship" /> {currentEvent.venue}
            </span>
          </div>
          <p className="mx-auto mt-5 sm:mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-foreground/85 drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
            Mauritius&rsquo; premier combat sports championship — uniting elite MMA, Brazilian Jiu-Jitsu, and Muay Thai athletes to compete for championship glory.
          </p>
          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild variant="fight" size="fight" className="w-full sm:w-auto shadow-[0_4px_20px_rgba(239,68,68,0.45)]">
              <Link href="/media">
                <Play className="h-4 w-4" fill="currentColor" /> Watch highlights
              </Link>
            </Button>
            <Button asChild variant="fightOutline" size="fight" className="w-full sm:w-auto backdrop-blur-sm">
              <Link href="/results">
                View results <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
        <a
          href="#event"
          aria-label="Scroll to next event"
          className="absolute bottom-8 sm:bottom-12 md:bottom-16 left-1/2 z-30 -translate-x-1/2 text-foreground/55 transition-colors hover:text-primary"
        >
          <ChevronDown className="h-6 w-6 sm:h-7 sm:w-7 animate-bounce" />
        </a>
        <TornEdgeBottom />
      </section>

      <section id="event" className="relative overflow-hidden bg-card-light py-12 text-card-light-foreground sm:py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              light
              label="Next event"
              title={
                <>
                  {currentEvent.name}
                  <br />
                  {currentEvent.title}
                </>
              }
              sub="One arena. Multiple disciplines. Athletes ready to leave everything inside the competition space."
            />
            <article className="grid overflow-hidden border border-card-light-foreground/15 bg-white text-card-light-foreground shadow-xl lg:grid-cols-2">
              <BoutPhotoArea bout={main} tall />
              <div className="flex flex-col justify-center px-5 py-8 sm:px-8 sm:py-10 md:px-14 text-center">
                <p className="flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
                  Main event · {currentEvent.date}
                </p>
                <h3 className="mt-3 sm:mt-4 text-3xl sm:text-4xl md:text-6xl leading-[.9] break-words">
                  {main.left} <span className="text-primary">vs</span> {main.right}
                </h3>
                <div className="mx-auto mt-6 sm:mt-8 w-full max-w-md space-y-2.5 sm:space-y-3 border-y border-card-light-foreground/15 py-4 sm:py-6 text-xs sm:text-sm font-bold uppercase">
                  <p className="flex items-center justify-center gap-2.5 sm:gap-3">
                    <CalendarDays className="h-4 w-4 text-primary" /> {currentEvent.date}
                  </p>
                  <p className="flex items-center justify-center gap-2.5 sm:gap-3">
                    <Clock3 className="h-4 w-4 text-primary" /> {currentEvent.doors}
                  </p>
                  <p className="flex items-center justify-center gap-2.5 sm:gap-3">
                    <MapPin className="h-4 w-4 text-primary" /> {currentEvent.venue}
                  </p>
                </div>
                <Link href="/events/bfc-2026" className={`${darkBtnCls} mt-6 sm:mt-8 self-center`}>
                  View event
                </Link>
              </div>
            </article>
          </ScrollReveal>
        </div>
      </section>

      <section id="media" className="relative overflow-hidden bg-card-light py-10 sm:py-16 md:py-20 text-card-light-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid overflow-hidden border border-card-light-foreground/15 bg-white shadow-xl lg:grid-cols-12">
              {/* Left Column: Fight Photo with Centered Play Button & Balanced Aspect Ratio */}
              <div className="group relative aspect-[16/10] sm:aspect-[16/10] lg:aspect-auto lg:col-span-7 overflow-hidden bg-black lg:min-h-[460px] xl:min-h-[500px]">
                <img
                  src={images.actionImage}
                  alt="MMA fight action inside the BFC cage"
                  loading="lazy"
                  width={1408}
                  height={1008}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-black/30 pointer-events-none" />

                {/* Pulsing/Glowing Red Play Button */}
                <Link
                  href="/media"
                  aria-label="Play BFC highlights"
                  className="absolute left-1/2 top-1/2 flex h-16 w-16 sm:h-20 sm:w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/90 bg-primary/95 text-white shadow-[0_0_35px_rgba(239,68,68,0.7)] backdrop-blur-sm transition-all duration-300 hover:scale-115 hover:bg-primary hover:border-white cursor-pointer z-10"
                >
                  <Play className="h-6 w-6 sm:h-7 sm:w-7 translate-x-0.5 fill-current" />
                </Link>

                {/* Bottom Overlay Badge */}
                <div className="absolute bottom-3.5 left-3.5 sm:bottom-4 sm:left-4 z-10 pointer-events-none">
                  <span className="rounded-xs bg-black/80 border border-white/20 px-2.5 py-1 text-[10px] sm:text-xs font-black uppercase tracking-wider text-white backdrop-blur-xs">
                    Official Fight Highlights
                  </span>
                </div>
              </div>

              {/* Right Column: Editorial Copy & Watch Highlights Action */}
              <div className="flex flex-col justify-center p-6 sm:p-10 md:p-12 lg:col-span-5 lg:p-12 xl:p-14 text-card-light-foreground">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
                  />
                  <p className="text-xs font-black uppercase tracking-[0.25em] text-primary">
                    Watch the highlights
                  </p>
                </div>
                <h2 className="mt-3 sm:mt-4 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-[.92] tracking-tight break-words text-card-light-foreground">
                  Relive the moments.
                  <br />
                  Witness the battles.
                </h2>
                <p className="mt-4 sm:mt-5 max-w-lg text-sm sm:text-base text-card-light-foreground/75 leading-relaxed font-sans">
                  Official highlights, fight-night moments, athlete performances and behind the scenes.
                </p>
                <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
                  <Button asChild variant="fight" size="fight">
                    <Link href="/media">
                      <Play className="h-4 w-4" fill="currentColor" /> Watch highlights
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Section className="bg-card-light text-card-light-foreground">
        <SectionHeading
          light
          label="Explore the fight card"
          title="BFC fight card"
          action={
            <Button
              asChild
              variant="fightOutline"
              size="fight"
              className="self-start border-card-light-foreground/70 text-card-light-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Link href="/fight-card">
                Full fight card <ArrowRight />
              </Link>
            </Button>
          }
        />
        <div className="grid gap-6 md:grid-cols-2">
          {currentBouts
            .filter((b) => b.segment !== "Preliminary Bouts")
            .slice(0, 5)
            .map((b, i) => (
              <BoutCard key={b.left} bout={b} tall={i === 0} className={i === 0 ? "md:col-span-2" : ""} />
            ))}
        </div>
      </Section>

      <TrendingAthletesCarousel athletes={currentAthletes} />

      <FeaturedNewsSection />

      <ArenaExperienceSection />

      <Section className="bg-card-light text-card-light-foreground">
        <SectionHeading
          light
          label="BFC results"
          title="Latest Bout Results · BFC 2026"
          action={
            <Button
              asChild
              variant="fightOutline"
              size="fight"
              className="self-start border-card-light-foreground/70 text-card-light-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Link href="/results">
                All results <ArrowRight />
              </Link>
            </Button>
          }
        />
        <div className="grid gap-4 md:grid-cols-2">
          {currentResults.map((r) => (
            <div
              key={r.winner}
              className="border border-card-light-foreground/15 bg-white p-6 shadow-sm transition-all duration-300 hover:border-primary/50 hover:-translate-y-1 hover:shadow-lg"
            >
              <p className="flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.25em] text-primary">
                <span
                  aria-hidden="true"
                  className="inline-block h-0 w-0 border-b-[7px] border-b-primary border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent"
                />
                {r.segment} · {r.division}
              </p>
              <p className="mt-3 font-display text-3xl font-black uppercase leading-none text-card-light-foreground">
                {r.winner} <span className="text-card-light-foreground/50">def.</span> {r.loser}
              </p>
              <p className="mt-3 text-xs font-bold uppercase text-card-light-foreground/60">
                Method: {r.method} · {r.time}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <PartnersMarqueeSection />

      <FAQSection />
    </>
  );
}
