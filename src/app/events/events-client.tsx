"use client";

import Link from "next/link";
import { ArrowRight, Calendar, MapPin, Play, Ticket } from "lucide-react";
import { ScrollReveal } from "@/components/bfc/site";
import { bouts, event, images, news } from "@/lib/bfc-data";

// Exact ripped/torn edge paths from reference image
const TOP_TORN_PATH =
  "M0,0 L0,17 L4,16 L8,15 L12,14 L16,15 L20,15 L24,14 L28,14 L32,15 L36,15 L40,15 L44,14 L48,15 L52,13 L56,12 L60,11 L64,12 L68,12 L72,12 L76,12 L80,12 L84,12 L88,16 L92,16 L96,17 L100,18 L104,18 L108,18 L112,17 L116,17 L120,16 L124,16 L128,17 L132,23 L136,23 L140,23 L144,23 L148,23 L152,23 L156,23 L160,23 L164,23 L168,21 L172,18 L176,18 L180,18 L184,18 L188,18 L192,18 L196,17 L200,18 L204,18 L208,18 L212,18 L216,17 L220,17 L224,17 L228,17 L232,17 L236,16 L240,16 L244,15 L248,15 L252,15 L256,16 L260,17 L264,17 L268,16 L272,16 L276,18 L280,18 L284,18 L288,18 L292,18 L296,17 L300,16 L304,17 L308,16 L312,16 L316,15 L320,15 L324,15 L328,15 L332,16 L336,16 L340,17 L344,15 L348,15 L352,15 L356,15 L360,15 L364,15 L368,15 L372,15 L376,15 L380,15 L384,15 L388,15 L392,16 L396,15 L400,16 L404,16 L408,17 L412,18 L416,18 L420,18 L424,18 L428,17 L432,16 L436,17 L440,16 L444,16 L448,17 L452,17 L456,17 L460,17 L464,17 L468,15 L472,15 L476,15 L480,15 L484,15 L488,15 L492,16 L496,17 L500,17 L504,17 L508,16 L512,16 L516,17 L520,17 L524,16 L528,16 L532,16 L536,16 L540,15 L544,15 L548,15 L552,15 L556,15 L560,15 L564,15 L568,15 L572,15 L576,15 L580,15 L584,16 L588,16 L592,16 L596,16 L600,16 L604,16 L608,16 L612,16 L616,16 L620,16 L624,15 L628,15 L632,15 L636,16 L640,16 L644,18 L648,18 L652,19 L656,16 L660,15 L664,16 L668,17 L672,15 L676,15 L680,15 L684,15 L688,15 L692,15 L696,15 L700,15 L704,15 L708,15 L712,15 L716,15 L720,15 L724,18 L728,15 L732,15 L736,15 L740,15 L744,15 L748,15 L752,16 L756,17 L760,18 L764,18 L768,18 L772,18 L776,18 L780,17 L784,16 L788,17 L792,17 L796,17 L800,17 L804,18 L808,18 L812,17 L816,17 L820,17 L824,18 L828,18 L832,18 L836,18 L840,18 L844,17 L848,16 L852,16 L856,16 L860,16 L864,15 L868,15 L872,16 L876,16 L880,18 L884,18 L888,18 L892,18 L896,18 L900,18 L904,18 L908,18 L912,18 L916,18 L920,18 L924,18 L928,18 L932,18 L936,18 L940,18 L944,18 L948,18 L952,18 L956,18 L960,18 L964,21 L968,17 L972,17 L976,16 L980,16 L984,16 L988,16 L992,16 L996,15 L1000,14 L1004,14 L1008,14 L1012,15 L1016,15 L1020,16 L1024,16 L1024,0 Z";

const BOT_TORN_PATH =
  "M0,26 L0,15 L4,16 L8,16 L12,16 L16,16 L20,16 L24,14 L28,15 L32,15 L36,15 L40,15 L44,14 L48,13 L52,10 L56,13 L60,13 L64,13 L68,13 L72,13 L76,12 L80,13 L84,13 L88,13 L92,13 L96,13 L100,13 L104,12 L108,12 L112,12 L116,12 L120,12 L124,12 L128,12 L132,12 L136,12 L140,14 L144,15 L148,15 L152,15 L156,15 L160,14 L164,15 L168,14 L172,13 L176,13 L180,13 L184,12 L188,12 L192,12 L196,14 L200,14 L204,14 L208,13 L212,13 L216,14 L220,14 L224,14 L228,14 L232,14 L236,14 L240,13 L244,13 L248,13 L252,13 L256,13 L260,14 L264,15 L268,15 L272,15 L276,15 L280,15 L284,15 L288,15 L292,13 L296,15 L300,16 L304,16 L308,15 L312,16 L316,16 L320,15 L324,15 L328,15 L332,16 L336,16 L340,16 L344,15 L348,14 L352,14 L356,15 L360,15 L364,12 L368,12 L372,12 L376,14 L380,15 L384,15 L388,15 L392,15 L396,15 L400,15 L404,15 L408,15 L412,15 L416,15 L420,15 L424,14 L428,14 L432,15 L436,15 L440,15 L444,15 L448,15 L452,15 L456,15 L460,16 L464,16 L468,16 L472,15 L476,15 L480,14 L484,15 L488,15 L492,14 L496,14 L500,14 L504,14 L508,14 L512,14 L516,13 L520,14 L524,15 L528,15 L532,15 L536,15 L540,15 L544,15 L548,16 L552,14 L556,14 L560,13 L564,14 L568,14 L572,15 L576,14 L580,14 L584,14 L588,14 L592,12 L596,13 L600,13 L604,13 L608,13 L612,14 L616,15 L620,16 L624,15 L628,15 L632,15 L636,16 L640,15 L644,16 L648,16 L652,16 L656,16 L660,16 L664,15 L668,15 L672,15 L676,14 L680,15 L684,15 L688,15 L692,15 L696,16 L700,16 L704,14 L708,14 L712,13 L716,14 L720,14 L724,13 L728,13 L732,13 L736,13 L740,13 L744,14 L748,15 L752,14 L756,14 L760,15 L764,15 L768,15 L772,15 L776,15 L780,15 L784,14 L788,14 L792,14 L796,14 L800,13 L804,13 L808,13 L812,13 L816,12 L820,13 L824,13 L828,13 L832,13 L836,13 L840,13 L844,12 L848,11 L852,7 L856,7 L860,7 L864,7 L868,8 L872,8 L876,8 L880,8 L884,9 L888,14 L892,14 L896,14 L900,14 L904,13 L908,12 L912,13 L916,13 L920,14 L924,14 L928,14 L932,19 L936,19 L940,19 L944,19 L948,18 L952,19 L956,19 L960,18 L964,18 L968,16 L972,16 L976,16 L980,16 L984,16 L988,16 L992,16 L996,16 L1000,16 L1004,16 L1008,16 L1012,15 L1016,14 L1020,12 L1024,11 L1024,26 Z";

export function EventsClient() {
  const mainBout = bouts[0];
  const recentArticles = news.slice(0, 3);

  return (
    <div className="relative bg-background text-foreground">
      {/* ────────────────────────────────────────────────────────── */}
      {/* 1. CINEMATIC HERO SECTION                                   */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] flex flex-col justify-center items-center overflow-hidden bg-black text-center pt-28 pb-32 sm:pb-36 px-4">
        {/* Background photo & gritty atmosphere overlays */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/bfc-cage-arena.jpg"
            alt="BFC Arena Octagon"
            className="h-full w-full object-cover object-center opacity-40 filter brightness-75 contrast-125"
          />
          {/* Subtle red smoke / fiery vignette layers */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.18)_0%,transparent_70%)] pointer-events-none" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
          <ScrollReveal>
            <p className="text-[11px] sm:text-xs font-black uppercase tracking-[0.35em] text-foreground/80 mb-3">
              BFC FIGHT NIGHT #01
            </p>

            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-[0.92]">
              {mainBout.left} <span className="text-primary">VS</span> {mainBout.right}
            </h1>

            <p className="mt-4 font-display text-base sm:text-xl md:text-2xl font-bold uppercase tracking-widest text-foreground/75">
              {event.venue}
            </p>

            {/* Date & Time pill */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-bold text-foreground/70">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-primary" />
                <span>{event.date}</span>
              </span>
              <span className="opacity-40">•</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                <span>{event.doors}</span>
              </span>
            </div>

            {/* Hero CTA buttons */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/media"
                className="subscribe-cut inline-flex h-12 items-center gap-2 border border-foreground/30 bg-black/60 px-7 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-300 hover:border-primary hover:bg-black/90 hover:text-primary"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Watch Trailer
              </Link>
              <Link
                href="/events/bfc-2026"
                className="subscribe-cut inline-flex h-12 items-center gap-2 bg-primary px-8 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-[0_0_25px_rgba(239,68,68,0.5)] transition-all duration-300 hover:bg-primary-strong hover:scale-105"
              >
                <Ticket className="h-4 w-4" />
                Get Tickets
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Torn Paper Edge Transitioning Into Light Fight Card */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 overflow-hidden leading-none select-none">
          <svg
            viewBox="0 0 1024 26"
            fill="currentColor"
            preserveAspectRatio="none"
            className="h-8 sm:h-12 md:h-16 w-full text-card-light"
            aria-hidden="true"
          >
            <path d={BOT_TORN_PATH} />
          </svg>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 2. BOUTS FIGHT CARD LIST (LIGHT THEMED SECTION)            */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pt-10 sm:pt-16 pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:gap-8">
            {bouts.map((bout, index) => (
              <ScrollReveal key={`${bout.left}-${bout.right}-${index}`} delay={index * 40}>
                {/* Segment Label Header */}
                <div className="text-center mb-2">
                  <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.3em] text-card-light-foreground/50">
                    {bout.segment} · {bout.weight}
                  </span>
                </div>

                {/* Matchup Row Card */}
                <article className="group relative overflow-hidden bg-white border border-card-light-foreground/10 shadow-sm transition-all duration-300 hover:shadow-md hover:border-primary/40 px-4 sm:px-8 md:px-12 py-5 sm:py-6">
                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6 md:gap-10">
                    {/* Left Fighter */}
                    <div className="flex items-center gap-3 sm:gap-5 justify-end text-right">
                      <div className="flex flex-col items-end">
                        <div className="flex items-center gap-2">
                          <span className="rounded-xs bg-primary px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-white">
                            {bout.division.includes("Pro") ? "PRO" : "AM"}
                          </span>
                          <h3 className="font-display text-lg sm:text-2xl md:text-3xl font-black uppercase leading-none tracking-tight text-card-light-foreground transition-colors group-hover:text-primary">
                            {bout.left}
                          </h3>
                        </div>
                        <p className="mt-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-card-light-foreground/50">
                          {bout.leftTeam} · MU
                        </p>
                      </div>

                      {/* Left Fighter Circular Frame */}
                      <div className="relative h-16 w-16 sm:h-22 sm:w-22 md:h-26 md:w-26 shrink-0 rounded-full overflow-hidden bg-card-light border-2 border-card-light-foreground/10 group-hover:border-primary/50 transition-colors">
                        <img
                          src={bout.leftImg}
                          alt={bout.left}
                          className="h-full w-full object-contain object-bottom pt-1 transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                    </div>

                    {/* Center VS & Details */}
                    <div className="flex flex-col items-center justify-center px-2">
                      <span className="font-display text-sm sm:text-base font-black italic uppercase text-card-light-foreground/40 group-hover:text-primary transition-colors">
                        VS
                      </span>
                      <Link
                        href="/fight-card"
                        className="mt-1.5 text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-card-light-foreground/60 hover:text-primary transition-colors underline underline-offset-4"
                      >
                        View Details
                      </Link>
                    </div>

                    {/* Right Fighter */}
                    <div className="flex items-center gap-3 sm:gap-5 justify-start text-left">
                      {/* Right Fighter Circular Frame */}
                      <div className="relative h-16 w-16 sm:h-22 sm:w-22 md:h-26 md:w-26 shrink-0 rounded-full overflow-hidden bg-card-light border-2 border-card-light-foreground/10 group-hover:border-primary/50 transition-colors">
                        <img
                          src={bout.rightImg}
                          alt={bout.right}
                          className="h-full w-full object-contain object-bottom pt-1 -scale-x-100 transition-transform duration-300 group-hover:-scale-x-110 group-hover:scale-y-110"
                        />
                      </div>

                      <div className="flex flex-col items-start">
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-lg sm:text-2xl md:text-3xl font-black uppercase leading-none tracking-tight text-card-light-foreground transition-colors group-hover:text-primary">
                            {bout.right}
                          </h3>
                          {index % 2 === 1 && (
                            <span className="rounded-xs bg-primary px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-white">
                              PRO
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-card-light-foreground/50">
                          {bout.rightTeam} · MU
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 3. RECENT NEWS SECTION (MATCHING REFERENCE EXACTLY)       */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pb-24 sm:pb-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            {/* Section Header */}
            <div className="mb-8 sm:mb-12 flex items-center justify-between">
              <div>
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
                  <span
                    aria-hidden="true"
                    className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
                  />
                  News
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-card-light-foreground">
                  Recent News
                </h2>
              </div>

              <Link
                href="/news"
                className="subscribe-cut inline-flex h-10 items-center gap-1.5 border border-card-light-foreground/20 bg-white px-4 text-[11px] font-bold uppercase tracking-wider text-card-light-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
              >
                View More News
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* 3 News Cards Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recentArticles.map((item) => (
                <article
                  key={item.slug}
                  className="group flex flex-col overflow-hidden bg-white border border-card-light-foreground/10 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:border-primary/40"
                >
                  {/* News Thumbnail */}
                  <Link
                    href={`/news/${item.slug}`}
                    className="relative aspect-video w-full overflow-hidden bg-surface-deep"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                    />
                  </Link>

                  {/* News Body */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <span className="rounded-xs bg-primary/10 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-primary">
                        {item.category}
                      </span>
                      <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold uppercase leading-snug tracking-tight text-card-light-foreground transition-colors group-hover:text-primary">
                        <Link href={`/news/${item.slug}`}>{item.title}</Link>
                      </h3>
                    </div>

                    <div className="mt-5 border-t border-card-light-foreground/10 pt-3 text-[11px] font-semibold text-card-light-foreground/50">
                      {item.date}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Torn Paper Edge Transitioning to Dark Footer */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 overflow-hidden leading-none select-none">
          <svg
            viewBox="0 0 1024 26"
            fill="currentColor"
            preserveAspectRatio="none"
            className="h-8 sm:h-12 md:h-16 w-full text-surface-deep"
            aria-hidden="true"
          >
            <path d={BOT_TORN_PATH} />
          </svg>
        </div>
      </section>
    </div>
  );
}
