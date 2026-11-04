"use client";

import Link from "next/link";
import {
  Shield,
  Swords,
  Trophy,
  Flame,
  Tv,
  Handshake,
  Dumbbell,
  Medal,
  Star,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import { ScrollReveal } from "@/components/bfc/site";
import { images } from "@/lib/bfc-data";

// Exact torn paper edge SVG matching design system
const BOT_TORN_PATH =
  "M0,26 L0,15 L4,16 L8,16 L12,16 L16,16 L20,16 L24,14 L28,15 L32,15 L36,15 L40,15 L44,14 L48,13 L52,10 L56,13 L60,13 L64,13 L68,13 L72,13 L76,12 L80,13 L84,13 L88,13 L92,13 L96,13 L100,13 L104,12 L108,12 L112,12 L116,12 L120,12 L124,12 L128,12 L132,12 L136,12 L140,14 L144,15 L148,15 L152,15 L156,15 L160,14 L164,15 L168,14 L172,13 L176,13 L180,13 L184,12 L188,12 L192,12 L196,14 L200,14 L204,14 L208,13 L212,13 L216,14 L220,14 L224,14 L228,14 L232,14 L236,14 L240,13 L244,13 L248,13 L252,13 L256,13 L260,14 L264,15 L268,15 L272,15 L276,15 L280,15 L284,15 L288,15 L292,13 L296,15 L300,16 L304,16 L308,15 L312,16 L316,16 L320,15 L324,15 L328,15 L332,16 L336,16 L340,16 L344,15 L348,14 L352,14 L356,15 L360,15 L364,12 L368,12 L372,12 L376,14 L380,15 L384,15 L388,15 L392,15 L396,15 L400,15 L404,15 L408,15 L412,15 L416,15 L420,15 L424,14 L428,14 L432,15 L436,15 L440,15 L444,15 L448,15 L452,15 L456,15 L460,16 L464,16 L468,16 L472,15 L476,15 L480,14 L484,15 L488,15 L492,14 L496,14 L500,14 L504,14 L508,14 L512,14 L516,13 L520,14 L524,15 L528,15 L532,15 L536,15 L540,15 L544,15 L548,16 L552,14 L556,14 L560,13 L564,14 L568,14 L572,15 L576,14 L580,14 L584,14 L588,14 L592,12 L596,13 L600,13 L604,13 L608,13 L612,14 L616,15 L620,16 L624,15 L628,15 L632,15 L636,16 L640,15 L644,16 L648,16 L652,16 L656,16 L660,16 L664,15 L668,15 L672,15 L676,14 L680,15 L684,15 L688,15 L692,15 L696,16 L700,16 L704,14 L708,14 L712,13 L716,14 L720,14 L724,13 L728,13 L732,13 L736,13 L740,13 L744,14 L748,15 L752,14 L756,14 L760,15 L764,15 L768,15 L772,15 L776,15 L780,15 L784,14 L788,14 L792,14 L796,14 L800,13 L804,13 L808,13 L812,13 L816,12 L820,13 L824,13 L828,13 L832,13 L836,13 L840,13 L844,12 L848,11 L852,7 L856,7 L860,7 L864,7 L868,8 L872,8 L876,8 L880,8 L884,9 L888,14 L892,14 L896,14 L900,14 L904,13 L908,12 L912,13 L916,13 L920,14 L924,14 L928,14 L932,19 L936,19 L940,19 L944,19 L948,18 L952,19 L956,19 L960,18 L964,18 L968,16 L972,16 L976,16 L980,16 L984,16 L988,16 L992,16 L996,16 L1000,16 L1004,16 L1008,16 L1012,15 L1016,14 L1020,12 L1024,11 L1024,26 Z";

interface ElitePartner {
  name: string;
  category: string;
  icon: React.ReactNode;
}

const elitePartners: ElitePartner[] = [
  { name: "MBJJF Federation", category: "Sanctioning Body", icon: <Shield className="h-10 w-10" /> },
  { name: "GAMMA Global", category: "MMA Advisory", icon: <Swords className="h-10 w-10" /> },
  { name: "Iron Fist Gym", category: "Training Camp", icon: <Dumbbell className="h-10 w-10" /> },
  { name: "Titan Academy", category: "Performance Camp", icon: <Medal className="h-10 w-10" /> },
  { name: "Champions Club", category: "Apparel Sponsor", icon: <Trophy className="h-10 w-10" /> },
  { name: "Warrior's Den", category: "Fight Equipment", icon: <Flame className="h-10 w-10" /> },
  { name: "Fight TV", category: "Broadcast Partner", icon: <Tv className="h-10 w-10" /> },
  { name: "Island Press", category: "Media Network", icon: <Handshake className="h-10 w-10" /> },
];

const mainEventLogos = [
  { name: "Fighting", icon: <Shield className="h-5 w-5" /> },
  { name: "MBJJF", icon: <Swords className="h-5 w-5" /> },
  { name: "GAMMA", icon: <Dumbbell className="h-5 w-5" /> },
  { name: "Iron Fist", icon: <Medal className="h-5 w-5" /> },
  { name: "Titan", icon: <Trophy className="h-5 w-5" /> },
  { name: "Fight TV", icon: <Flame className="h-5 w-5" /> },
  { name: "Warriors", icon: <Shield className="h-5 w-5" /> },
];

const testimonials = [
  {
    stars: 5,
    text: "Partnering with BFC allowed our brand to reach the most passionate combat sports community across the Indian Ocean. The arena activations and broadcast impressions exceeded every expectation.",
    name: "Jean-Luc Moreau",
    role: "Brand Director, Apex Nutrition",
    avatar: images.fighter1,
  },
  {
    stars: 5,
    text: "From pre-fight medical screenings to broadcast rights coordination, BFC operates with supreme international professionalism. They are setting the championship benchmark.",
    name: "Dr. Tariq Mansoor",
    role: "MBJJF Medical Commission",
    avatar: images.fighter2,
  },
  {
    stars: 5,
    text: "BFC events provide our athletes with the legitimate global platform they need. Sponsoring their fight nights has generated massive visibility and grassroots respect.",
    name: "Marco Rossi",
    role: "Head Coach, Titan Academy",
    avatar: images.fighter3,
  },
];

export function PartnersClient({
  initialPartners,
}: {
  initialPartners?: { name: string; category: string }[];
} = {}) {
  const partnersList: ElitePartner[] =
    initialPartners && initialPartners.length > 0
      ? initialPartners.map((p, i) => {
          const defaultIcons = [
            <Shield key="1" className="h-10 w-10" />,
            <Swords key="2" className="h-10 w-10" />,
            <Dumbbell key="3" className="h-10 w-10" />,
            <Medal key="4" className="h-10 w-10" />,
            <Trophy key="5" className="h-10 w-10" />,
            <Flame key="6" className="h-10 w-10" />,
            <Tv key="7" className="h-10 w-10" />,
            <Handshake key="8" className="h-10 w-10" />,
          ];
          return {
            name: p.name,
            category: p.category,
            icon: defaultIcons[i % defaultIcons.length],
          };
        })
      : elitePartners;

  return (
    <div className="relative bg-background text-foreground">
      {/* ────────────────────────────────────────────────────────── */}
      {/* 1. CINEMATIC HERO SECTION                                   */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[46vh] sm:min-h-[52vh] flex flex-col justify-end overflow-hidden bg-black pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
        {/* Background photo & cage arena overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/bfc-cage-arena.jpg"
            alt="BFC Arena Octagon"
            className="h-full w-full object-cover object-center opacity-35 filter brightness-75 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.15)_0%,transparent_70%)] pointer-events-none" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <ScrollReveal>
            <h1 className="font-display text-4xl xs:text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight text-white leading-none">
              Our Partners <span className="sr-only">— Battle For Champions Sponsors & Sanctioning Bodies</span>
            </h1>
          </ScrollReveal>

          {/* Breadcrumb right-aligned matching reference image */}
          <div className="text-[11px] font-black uppercase tracking-widest text-foreground/50 pb-2">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>{" "}
            / <span className="text-foreground/75">Pages</span> /{" "}
            <span className="text-primary font-black">Our Partners</span>
          </div>
        </div>

        {/* Bottom Torn Paper Edge Transitioning Into Light Content */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 overflow-hidden leading-none select-none">
          <svg
            viewBox="0 0 1024 26"
            fill="currentColor"
            preserveAspectRatio="none"
            className="h-7 sm:h-11 md:h-14 lg:h-16 w-full text-card-light"
            aria-hidden="true"
          >
            <path d={BOT_TORN_PATH} />
          </svg>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 2. ELITE PARTNERS (4x2 CLEAN WHITE TILES GRID)             */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pt-14 sm:pt-20 pb-16 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            {/* Section Header */}
            <div className="mb-10 sm:mb-14">
              <div className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-0 w-0 border-b-[7px] border-b-primary border-l-[4.5px] border-l-transparent border-r-[4.5px] border-r-transparent"
                />
                <p className="text-[11px] font-black uppercase tracking-[0.25em] text-primary">
                  Official Sponsors
                </p>
              </div>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-card-light-foreground">
                Elite Partners
              </h2>
            </div>

            {/* 4x2 Logo Tiles Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
              {partnersList.map((partner) => (
                <div
                  key={partner.name}
                  className="group flex flex-col items-center justify-center bg-white border border-card-light-foreground/15 aspect-square p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-primary/50 cursor-pointer"
                >
                  <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border-2 border-card-light-foreground/20 text-card-light-foreground transition-all duration-300 group-hover:border-primary group-hover:text-primary group-hover:scale-110">
                    {partner.icon}
                  </div>
                  <h3 className="mt-4 font-display text-base sm:text-lg font-black uppercase tracking-tight text-card-light-foreground text-center transition-colors group-hover:text-primary">
                    {partner.name}
                  </h3>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-card-light-foreground/50 text-center">
                    {partner.category}
                  </p>
                </div>
              ))}
            </div>

            {/* Main Event Partners Carousel/Row Below Grid */}
            <div className="mt-20 sm:mt-24 text-center">
              <h3 className="font-display text-lg sm:text-xl font-black uppercase tracking-wider text-card-light-foreground/80 mb-8">
                Main Event Partners
              </h3>
              <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-12 opacity-75">
                {mainEventLogos.map((p) => (
                  <div
                    key={p.name}
                    className="flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-300 hover:opacity-100 hover:text-primary hover:scale-110"
                  >
                    <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border-2 border-current">
                      {p.icon}
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-wider text-card-light-foreground/70">
                      {p.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 3. ABOUT BFC SECTION WITH RED RECAP BADGE (SPLIT LAYOUT)    */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column: Image with Red Floating Badge */}
              <div className="lg:col-span-6 relative">
                <div className="relative overflow-hidden bg-black border border-card-light-foreground/15 shadow-md">
                  <img
                    src={images.trainingImage}
                    alt="BFC Athletes Training"
                    className="h-80 sm:h-96 md:h-[460px] w-full object-cover"
                  />
                </div>

                {/* Red floating "RECAP AN UNFORGETTABLE 2026" Badge */}
                <div className="absolute bottom-4 right-4 sm:-bottom-4 sm:-right-4 bg-primary text-white p-4 sm:p-5 shadow-2xl flex items-center gap-3.5 max-w-[240px]">
                  <RotateCcw className="h-6 w-6 shrink-0 text-white animate-spin-slow" />
                  <span className="font-display text-xs sm:text-sm font-black uppercase leading-tight tracking-wider">
                    Recap An Unforgettable 2026
                  </span>
                </div>
              </div>

              {/* Right Column: About BFC Text Content */}
              <div className="lg:col-span-6">
                <div className="flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="inline-block h-0 w-0 border-b-[7px] border-b-primary border-l-[4.5px] border-l-transparent border-r-[4.5px] border-r-transparent"
                  />
                  <p className="text-[11px] font-black uppercase tracking-[0.25em] text-primary">
                    BFC Mission
                  </p>
                </div>

                <h2 className="mt-2 font-display text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-card-light-foreground">
                  About BFC
                </h2>

                <div className="mt-6 space-y-4 text-xs sm:text-sm font-semibold text-card-light-foreground/75 leading-relaxed">
                  <p>
                    Battle For Champions (BFC) is dedicated to elevating Mauritius and Indian Ocean combat sports, uniting athletes, fans, and partners in a shared passion for competitive excellence.
                  </p>
                  <p>
                    Our goal is to build long-term relationships that drive growth in combat sports, providing platforms for fighters to showcase their skills on a professional international stage.
                  </p>
                  <p>
                    With continuous media exposure, sell-out live arena events, and multi-channel broadcast reach, partnering with BFC delivers unmatched brand visibility, premium VIP hospitality, and deep connection with the fight sports community.
                  </p>
                </div>

                <div className="mt-8">
                  <Link
                    href="/about"
                    className="subscribe-cut inline-flex h-12 items-center gap-2 bg-black text-white px-8 text-xs font-black uppercase tracking-wider transition-all duration-300 hover:bg-primary hover:text-white hover:scale-105"
                  >
                    Learn More About Us
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 4. CLIENTS SAY ABOUT US (TESTIMONIALS)                      */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pb-24 sm:pb-36">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            {/* Section Header */}
            <div className="text-center mb-10 sm:mb-14">
              <p className="flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
                <span
                  aria-hidden="true"
                  className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
                />
                Testimonials
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-card-light-foreground">
                Clients Say About Us
              </h2>
            </div>

            {/* 3 Testimonials Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {testimonials.map((t) => (
                <article
                  key={t.name}
                  className="flex flex-col justify-between bg-white border border-card-light-foreground/15 p-6 sm:p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-primary/50"
                >
                  <div>
                    {/* 5 Red Stars */}
                    <div className="flex gap-1 text-primary">
                      {Array.from({ length: t.stars }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>

                    <p className="mt-5 text-xs sm:text-sm font-semibold text-card-light-foreground/75 leading-relaxed">
                      &ldquo;{t.text}&rdquo;
                    </p>
                  </div>

                  {/* Author Meta */}
                  <div className="mt-8 flex items-center gap-3 border-t border-card-light-foreground/10 pt-4">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="h-10 w-10 rounded-full object-cover border border-card-light-foreground/15"
                    />
                    <div>
                      <h4 className="font-display text-base font-black uppercase text-card-light-foreground">
                        {t.name}
                      </h4>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-card-light-foreground/50">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
