import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronDown, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AthleteCard,
  NewsCard,
  PartnersBlock,
  ScrollReveal,
  Section,
  SectionHeading,
  darkBtnCls,
} from "@/components/bfc/site";
import { FAQSection } from "@/components/bfc/faq-section";
import { ArenaExperienceSection, TornEdgeBottom, TornEdgeTop } from "@/components/bfc/arena-experience-section";
import { FeaturedNewsSection } from "@/components/bfc/featured-news-section";
import { TrendingAthletesCarousel } from "@/components/bfc/trending-athletes-carousel";
import { PartnersMarqueeSection } from "@/components/bfc/partners-marquee-section";
import { JsonLd } from "@/components/seo/json-ld";
import { getSportsEventSchema, getFAQPageSchema } from "@/lib/schema";
import {
  athletes as fallbackAthletes,
  bouts as fallbackBouts,
  event as fallbackEvent,
  news as fallbackNews,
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
      {/* ── HERO — full-bleed fighter face-off, responsive on mobile & desktop ── */}
      <section className="relative flex min-h-[100svh] sm:min-h-[850px] md:min-h-screen items-center justify-center overflow-hidden pt-24 pb-20 sm:py-28 md:py-36">
        {/* Background fighter image with dedicated mobile composition */}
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
            className="h-full w-full object-cover object-[center_20%] sm:object-center brightness-95"
          />
        </picture>

        {/* Dark cinematic vignette — optimized for mobile & desktop readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/35 to-black/95 sm:via-black/25 sm:to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 sm:from-black/60 sm:to-black/60" />
        {/* Subtle red glow from centre, echoing arena spotlights */}
        <div className="absolute inset-0 bg-radial-[at_50%_45%] from-primary/15 via-transparent to-transparent pointer-events-none" />

        {/* Ghost watermark text — large BFC behind the fighters */}
        <span
          aria-hidden
          className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[32vw] sm:text-[28vw] md:text-[22vw] font-black italic leading-none text-white/[0.04] whitespace-nowrap z-0"
        >
          BFC
        </span>

        {/* ── Centred content overlay ── */}
        <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">

          {/* Date chip */}
          <p className="inline-flex items-center gap-2 border border-foreground/25 bg-black/60 px-3.5 py-1 text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] text-foreground/80 backdrop-blur-sm mb-4 sm:mb-6">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_6px_rgba(239,68,68,0.9)]" />
            {currentEvent.dateChip} · {currentEvent.name}
          </p>

          {/* Main-event fighter clash — compact, minimal, responsive */}
          <h1 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black italic uppercase leading-tight tracking-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
            <span className="sr-only">Battle For Champions Mauritius · Premier MMA &amp; Combat Sports Championship · </span>
            <span className="text-foreground">{main.left}</span>
            {" "}
            <span className="text-primary px-1">VS</span>
            {" "}
            <span className="text-foreground">{main.right}</span>
          </h1>

          {/* Venue */}
          <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-foreground/75 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            {currentEvent.venue}
          </p>

          {/* Discipline / weight tags */}
          <div className="mt-3.5 sm:mt-5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5">
            {["Main Event", main.discipline, main.weight].map((tag) => (
              <span
                key={tag}
                className="border border-foreground/20 bg-black/50 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[11px] font-black uppercase tracking-wider sm:tracking-widest text-foreground/70 backdrop-blur-xs"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Divider */}
          <div className="mx-auto mt-5 sm:mt-8 h-px w-20 sm:w-32 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

          {/* CTA buttons — strictly side-by-side matching reference image */}
          <div className="mt-6 sm:mt-8 flex flex-row items-center justify-center gap-3 sm:gap-4">
            {/* Red Button: transitions to white background & black text on hover */}
            <Link
              href="/pricing"
              className="subscribe-cut inline-flex h-10 sm:h-11 md:h-12 items-center justify-center bg-primary px-5 sm:px-7 md:px-8 text-[11px] sm:text-xs font-black uppercase tracking-wider text-white shadow-[0_0_24px_rgba(239,68,68,0.55)] transition-all duration-300 ease-out hover:bg-white hover:text-black hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:-translate-y-0.5 active:translate-y-0"
            >
              Buy Tickets
            </Link>

            {/* View Event Button: continuous border around the cut corner + transitions to white background & black text on hover */}
            <Link
              href="/events"
              className="subscribe-cut group relative inline-flex h-10 sm:h-11 md:h-12 p-[1.5px] bg-white/90 shadow-[0_0_20px_rgba(0,0,0,0.4)] transition-all duration-300 ease-out hover:bg-white hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:-translate-y-0.5 active:translate-y-0"
            >
              <span className="subscribe-cut flex h-full w-full items-center justify-center bg-black/85 px-5 sm:px-7 md:px-8 text-[11px] sm:text-xs font-black uppercase tracking-wider text-white transition-all duration-300 ease-out group-hover:bg-white group-hover:text-black">
                View Event
              </span>
            </Link>
          </div>

          {/* Partner logos strip — compact and wrap-friendly on mobile */}
          <div className="mt-8 sm:mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-4 md:gap-6 opacity-40">
            {["MBJJF", "GAMMA", "MMA MU", "WAKO", "IFMA", "FIAS"].map((p) => (
              <span key={p} className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.18em] text-foreground/80 border border-foreground/20 px-2 py-0.5 sm:px-2.5 sm:py-1">
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <a
          href="#event"
          aria-label="Scroll to next event"
          className="absolute bottom-6 sm:bottom-10 left-1/2 z-30 -translate-x-1/2 text-foreground/40 transition-colors hover:text-primary"
        >
          <ChevronDown className="h-5 w-5 sm:h-7 sm:w-7 animate-bounce" />
        </a>

        <TornEdgeBottom />
      </section>

      {/* ── NEXT EVENT — Fight card grid, reference-inspired ── */}
      <section id="event" className="relative bg-card-light py-14 sm:py-20 md:py-28 text-card-light-foreground overflow-hidden">
        {/* Top fade — blends seamlessly with hero torn edge above */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 h-24 bg-gradient-to-b from-card-light to-transparent z-10" />
        {/* Bottom fade — blends into the media section below */}
        <div className="pointer-events-none absolute left-0 right-0 bottom-0 h-24 bg-gradient-to-t from-card-light to-transparent z-10" />
        {/* Subtle dot texture for depth */}
        <div aria-hidden className="footer-dots absolute inset-0 opacity-40" />
        <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10 sm:mb-14">
              <div>
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.3em] text-primary mb-3">
                  <span aria-hidden className="inline-block h-0 w-0 border-b-[7px] border-b-primary border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent" />
                  Fight Card
                </p>
                <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-black uppercase leading-[.88] text-card-light-foreground">
                  Upcoming Events
                </h2>
              </div>
            </div>
          </ScrollReveal>

          {/* 2-column bout card grid */}
          <div className="grid gap-5 sm:grid-cols-2">
            {currentBouts
              .filter((b) => b.segment !== "Preliminary Bouts")
              .slice(0, 4)
              .map((bout, i) => (
                <ScrollReveal key={bout.left} delay={i * 80}>
                  <article className="group relative flex flex-col overflow-hidden bg-white border border-card-light-foreground/8 shadow-[0_2px_16px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_16px_48px_rgba(0,0,0,0.14)] hover:border-primary/20">

                    {/* Fighter photo duel area */}
                    <div className="relative flex h-56 sm:h-64 md:h-72 items-end justify-center overflow-hidden bg-gradient-to-b from-[#e8e8e8] to-[#d0d0d0]">

                      {/* Segment + date pill row */}
                      <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between">
                        <span className="bg-primary px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-white">
                          {bout.segment}
                        </span>
                        <span className="bg-black/60 backdrop-blur-xs px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-white">
                          {currentEvent.dateChip}
                        </span>
                      </div>

                      {/* Discipline tag — bottom left */}
                      <div className="absolute bottom-3 left-3 z-20">
                        <span className="border border-card-light-foreground/25 bg-white/80 backdrop-blur-xs px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-card-light-foreground/70">
                          {bout.discipline} · {bout.weight}
                        </span>
                      </div>

                      {/* Left fighter */}
                      <img
                        src={bout.leftImg}
                        alt={bout.left}
                        loading="lazy"
                        width={400}
                        height={600}
                        className="absolute left-0 bottom-0 h-[90%] w-auto max-w-[42%] object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-translate-x-1 drop-shadow-[4px_0_12px_rgba(0,0,0,0.18)]"
                      />

                      {/* Giant italic VS — centred, red fade */}
                      <span
                        aria-hidden
                        className="relative z-10 mb-6 font-display text-[4.5rem] sm:text-[5.5rem] md:text-[6.5rem] font-black italic leading-none text-primary select-none
                          drop-shadow-[0_2px_0_rgba(0,0,0,0.12)]
                          transition-transform duration-300 group-hover:scale-110"
                        style={{
                          WebkitTextStroke: "1px rgba(239,68,68,0.3)",
                        }}
                      >
                        VS
                      </span>

                      {/* Right fighter (mirrored) */}
                      <img
                        src={bout.rightImg}
                        alt={bout.right}
                        loading="lazy"
                        width={400}
                        height={600}
                        className="absolute right-0 bottom-0 h-[90%] w-auto max-w-[42%] -scale-x-100 object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-x-[-1.05] group-hover:scale-y-105 group-hover:translate-x-1 drop-shadow-[-4px_0_12px_rgba(0,0,0,0.18)]"
                      />
                    </div>

                    {/* Info row below image */}
                    <div className="flex flex-col items-center px-5 py-6 sm:px-7 sm:py-7 text-center border-t border-card-light-foreground/8">
                      {/* Venue */}
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-card-light-foreground/45 mb-2">
                        {currentEvent.venue}
                      </p>

                      {/* Fighter names */}
                      <h3 className="font-display text-xl sm:text-2xl font-black uppercase leading-tight text-card-light-foreground break-words group-hover:text-primary transition-colors duration-300">
                        {bout.left}{" "}
                        <span className="text-primary">VS</span>{" "}
                        {bout.right}
                      </h3>

                      {/* CTA button */}
                      <Link
                        href="/fight-card"
                        className={`${darkBtnCls} mt-5`}
                      >
                        View Details
                      </Link>
                    </div>

                    {/* Hover red accent line at bottom */}
                    <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-primary transition-all duration-500 ease-out group-hover:w-full" />
                  </article>
                </ScrollReveal>
              ))}
          </div>
        </div>
      </section>

      <section id="media" className="relative overflow-hidden bg-card-light pb-10 pt-0 sm:pb-16 sm:pt-0 md:pb-20 md:pt-0 text-card-light-foreground">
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

      {/* ── LATEST VIDEOS — Dark section with torn paper edges ── */}
      <section className="relative overflow-hidden bg-surface-deep py-20 sm:py-28 md:py-32 text-foreground">
        {/* Torn paper edges — white shapes that organically blend into the light sections above/below */}
        <TornEdgeTop />
        <TornEdgeBottom />

        {/* Subtle dot texture */}
        <div aria-hidden className="footer-dots absolute inset-0 opacity-30" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            {/* Section header */}
            <div className="mb-10 sm:mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.3em] text-primary mb-3">
                  <span aria-hidden className="inline-block h-0 w-0 border-b-[7px] border-b-primary border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent" />
                  Articles
                </p>
                <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-black uppercase leading-[.88] text-foreground">
                  Latest Videos
                </h2>
              </div>
              <Link
                href="/news"
                className="inline-flex h-11 sm:h-12 shrink-0 items-center gap-2 border border-foreground/30 px-5 sm:px-7 text-xs font-bold uppercase tracking-wider text-foreground transition-all duration-300 hover:bg-primary hover:border-primary hover:text-white hover:-translate-y-0.5 self-start"
              >
                View All News <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>

          {/* 2×2 video article grid */}
          <div className="grid gap-5 sm:grid-cols-2">
            {fallbackNews.slice(0, 4).map((item, i) => (
              <ScrollReveal key={item.slug} delay={i * 70}>
                <Link
                  href={`/news/${item.slug}`}
                  className="group flex overflow-hidden border border-foreground/10 bg-surface-raised transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
                >
                  {/* Left — thumbnail with play button */}
                  <div className="relative w-[42%] shrink-0 overflow-hidden bg-black">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108 opacity-75 group-hover:opacity-90"
                    />
                    {/* Red play button */}
                    <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-primary text-white shadow-[0_0_20px_rgba(239,68,68,0.6)] transition-all duration-300 group-hover:scale-115 group-hover:shadow-[0_0_30px_rgba(239,68,68,0.8)]">
                      <Play className="h-5 w-5 translate-x-0.5 fill-current" />
                    </span>
                  </div>

                  {/* Right — article content */}
                  <div className="flex flex-1 flex-col justify-center px-5 py-6 sm:px-6 sm:py-7">
                    {/* Category tag */}
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-3">
                      {item.category}
                    </p>
                    {/* Title */}
                    <h3 className="font-display text-base sm:text-lg md:text-xl font-black uppercase leading-tight text-foreground break-words transition-colors duration-300 group-hover:text-primary">
                      {item.title}
                    </h3>
                    {/* Date */}
                    <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-foreground/40">
                      {item.date}
                    </p>
                    {/* Bottom red accent line */}
                    <span className="mt-4 block h-[2px] w-0 bg-primary transition-all duration-500 ease-out group-hover:w-10" />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <FAQSection />
    </>
  );
}
