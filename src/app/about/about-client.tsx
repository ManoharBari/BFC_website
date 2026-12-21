"use client";

import Link from "next/link";
import {
  Play,
  Star,
  Shield,
  Swords,
  Dumbbell,
  Medal,
  Trophy,
  Flame,
  ArrowRight,
} from "lucide-react";
import { ScrollReveal, socialLinks } from "@/components/bfc/site";
import { images } from "@/lib/bfc-data";

// Exact torn paper edge SVG paths from the design system
const TOP_TORN_PATH =
  "M0,0 L0,17 L4,16 L8,15 L12,14 L16,15 L20,15 L24,14 L28,14 L32,15 L36,15 L40,15 L44,14 L48,15 L52,13 L56,12 L60,11 L64,12 L68,12 L72,12 L76,12 L80,12 L84,12 L88,16 L92,16 L96,17 L100,18 L104,18 L108,18 L112,17 L116,17 L120,16 L124,16 L128,17 L132,23 L136,23 L140,23 L144,23 L148,23 L152,23 L156,23 L160,23 L164,23 L168,21 L172,18 L176,18 L180,18 L184,18 L188,18 L192,18 L196,17 L200,18 L204,18 L208,18 L212,18 L216,17 L220,17 L224,17 L228,17 L232,17 L236,16 L240,16 L244,15 L248,15 L252,15 L256,16 L260,17 L264,17 L268,16 L272,16 L276,18 L280,18 L284,18 L288,18 L292,18 L296,17 L300,16 L304,17 L308,16 L312,16 L316,15 L320,15 L324,15 L328,15 L332,16 L336,16 L340,17 L344,15 L348,15 L352,15 L356,15 L360,15 L364,15 L368,15 L372,15 L376,15 L380,15 L384,15 L388,15 L392,16 L396,15 L400,16 L404,16 L408,17 L412,18 L416,18 L420,18 L424,18 L428,17 L432,16 L436,17 L440,16 L444,16 L448,17 L452,17 L456,17 L460,17 L464,17 L468,15 L472,15 L476,15 L480,15 L484,15 L488,15 L492,16 L496,17 L500,17 L504,17 L508,16 L512,16 L516,17 L520,17 L524,16 L528,16 L532,16 L536,16 L540,15 L544,15 L548,15 L552,15 L556,15 L560,15 L564,15 L568,15 L572,15 L576,15 L580,15 L584,16 L588,16 L592,16 L596,16 L600,16 L604,16 L608,16 L612,16 L616,16 L620,16 L624,15 L628,15 L632,15 L636,16 L640,16 L644,18 L648,18 L652,19 L656,16 L660,15 L664,16 L668,17 L672,15 L676,15 L680,15 L684,15 L688,15 L692,15 L696,15 L700,15 L704,15 L708,15 L712,15 L716,15 L720,15 L724,18 L728,15 L732,15 L736,15 L740,15 L744,15 L748,15 L752,16 L756,17 L760,18 L764,18 L768,18 L772,18 L776,18 L780,17 L784,16 L788,17 L792,17 L796,17 L800,17 L804,18 L808,18 L812,17 L816,17 L820,17 L824,18 L828,18 L832,18 L836,18 L840,18 L844,17 L848,16 L852,16 L856,16 L860,16 L864,15 L868,15 L872,16 L876,16 L880,18 L884,18 L888,18 L892,18 L896,18 L900,18 L904,18 L908,18 L912,18 L916,18 L920,18 L924,18 L928,18 L932,18 L936,18 L940,18 L944,18 L948,18 L952,18 L956,18 L960,18 L964,21 L968,17 L972,17 L976,16 L980,16 L984,16 L988,16 L992,16 L996,15 L1000,14 L1004,14 L1008,14 L1012,15 L1016,15 L1020,16 L1024,16 L1024,0 Z";

const BOT_TORN_PATH =
  "M0,26 L0,15 L4,16 L8,16 L12,16 L16,16 L20,16 L24,14 L28,15 L32,15 L36,15 L40,15 L44,14 L48,13 L52,10 L56,13 L60,13 L64,13 L68,13 L72,13 L76,12 L80,13 L84,13 L88,13 L92,13 L96,13 L100,13 L104,12 L108,12 L112,12 L116,12 L120,12 L124,12 L128,12 L132,12 L136,12 L140,14 L144,15 L148,15 L152,15 L156,15 L160,14 L164,15 L168,14 L172,13 L176,13 L180,13 L184,12 L188,12 L192,12 L196,14 L200,14 L204,14 L208,13 L212,13 L216,14 L220,14 L224,14 L228,14 L232,14 L236,14 L240,13 L244,13 L248,13 L252,13 L256,13 L260,14 L264,15 L268,15 L272,15 L276,15 L280,15 L284,15 L288,15 L292,13 L296,15 L300,16 L304,16 L308,15 L312,16 L316,16 L320,15 L324,15 L328,15 L332,16 L336,16 L340,16 L344,15 L348,14 L352,14 L356,15 L360,15 L364,12 L368,12 L372,12 L376,14 L380,15 L384,15 L388,15 L392,15 L396,15 L400,15 L404,15 L408,15 L412,15 L416,15 L420,15 L424,14 L428,14 L432,15 L436,15 L440,15 L444,15 L448,15 L452,15 L456,15 L460,16 L464,16 L468,16 L472,15 L476,15 L480,14 L484,15 L488,15 L492,14 L496,14 L500,14 L504,14 L508,14 L512,14 L516,13 L520,14 L524,15 L528,15 L532,15 L536,15 L540,15 L544,15 L548,16 L552,14 L556,14 L560,13 L564,14 L568,14 L572,15 L576,14 L580,14 L584,14 L588,14 L592,12 L596,13 L600,13 L604,13 L608,13 L612,14 L616,15 L620,16 L624,15 L628,15 L632,15 L636,16 L640,15 L644,16 L648,16 L652,16 L656,16 L660,16 L664,15 L668,15 L672,15 L676,14 L680,15 L684,15 L688,15 L692,15 L696,16 L700,16 L704,14 L708,14 L712,13 L716,14 L720,14 L724,13 L728,13 L732,13 L736,13 L740,13 L744,14 L748,15 L752,14 L756,14 L760,15 L764,15 L768,15 L772,15 L776,15 L780,15 L784,14 L788,14 L792,14 L796,14 L800,13 L804,13 L808,13 L812,13 L816,12 L820,13 L824,13 L828,13 L832,13 L836,13 L840,13 L844,12 L848,11 L852,7 L856,7 L860,7 L864,7 L868,8 L872,8 L876,8 L880,8 L884,9 L888,14 L892,14 L896,14 L900,14 L904,13 L908,12 L912,13 L916,13 L920,14 L924,14 L928,14 L932,19 L936,19 L940,19 L944,19 L948,18 L952,19 L956,19 L960,18 L964,18 L968,16 L972,16 L976,16 L980,16 L984,16 L988,16 L992,16 L996,16 L1000,16 L1004,16 L1008,16 L1012,15 L1016,14 L1020,12 L1024,11 L1024,26 Z";

const partnerLogos = [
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
    text: "BFC completely transformed combat sports in Mauritius. The production quality, fighters, and electric atmosphere in the arena are on par with international tier-1 promotions.",
    name: "Chris Toralba",
    role: "MMA Fan & Season Ticket Holder",
    avatar: images.fighter1,
  },
  {
    stars: 5,
    text: "As a veteran striking coach, BFC provides the professional sanctioning, medical standards, and fighter-first compensation our athletes have long deserved across the Indian Ocean.",
    name: "Marco Ray",
    role: "Head Coach, Titan Academy",
    avatar: images.fighter2,
  },
  {
    stars: 5,
    text: "What sets BFC apart is their strict safety protocols and unified rules. As a supporter, watching these high-level bouts live at Phoenix Gymnasium is unforgettable.",
    name: "Rita Bennett",
    role: "Community Supporter",
    avatar: images.fighter3,
  },
];

// TODO(content): Replace placeholder staff with real BFC organizers/directors when supplied
const teamMembers = [
  {
    name: "Logan Pierce",
    role: "Event Director",
    bio: "Seasoned live-event producer delivering sell-out fight nights across the Indian Ocean with world-class arena operations.",
    image: images.fighter1,
  },
  {
    name: "Nico Alvarez",
    role: "Head Coach & Technical",
    bio: "Former national MMA champion overseeing fighter talent pathways, athlete safety protocols, and sanctioning alignment.",
    image: images.fighter2,
  },
  {
    name: "Maya Lennox",
    role: "Marketing & Brand Lead",
    bio: "Driving international fight broadcast expansion, digital storytelling, and brand partnerships across Mauritius.",
    image: images.fighter3,
  },
];

export function AboutClient() {
  return (
    <div className="relative bg-background text-foreground">
      {/* ────────────────────────────────────────────────────────── */}
      {/* 1. CINEMATIC HERO SECTION                                   */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[46vh] sm:min-h-[52vh] flex flex-col justify-end overflow-hidden bg-black pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/bfc-cage-arena.jpg"
            alt="BFC Octagon Arena in Mauritius during championship fight night"
            className="h-full w-full object-cover object-center opacity-35 filter brightness-75 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.15)_0%,transparent_70%)] pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <ScrollReveal>
            <h1 className="font-display text-4xl xs:text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight text-white leading-none">
              About <span className="sr-only">Battle For Champions Mauritius</span>
            </h1>
          </ScrollReveal>

          <div className="text-[11px] font-black uppercase tracking-widest text-foreground/50 pb-2">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>{" "}
            / <span className="text-foreground/75">Pages</span> /{" "}
            <span className="text-primary font-black">About</span>
          </div>
        </div>

        {/* Bottom Torn Edge into Light Content */}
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
      {/* 2. GET TO KNOW ABOUT US (OVERLAPPING HERO PHOTO & CARD)     */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pt-12 sm:pt-20 pb-16 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="relative">
              {/* Main Arena Photo with Red Bottom Underline */}
              <div className="relative overflow-hidden bg-black max-w-2xl border border-card-light-foreground/15 shadow-md">
                <img
                  src="/assets/bfc-cage-arena.jpg"
                  alt="BFC Arena Octagon Cage"
                  className="h-72 sm:h-96 md:h-[460px] w-full object-cover"
                />
                <div className="h-1.5 w-full bg-primary" />
              </div>

              {/* Information Card (Flows naturally on mobile/tablet, overlaps on desktop) */}
              <div className="mt-8 lg:mt-0 lg:absolute lg:top-12 lg:right-0 lg:max-w-lg bg-white border border-card-light-foreground/15 p-6 sm:p-8 lg:p-10 shadow-2xl z-10">
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-card-light-foreground">
                  Get to Know About Us
                </h2>

                <div className="mt-6 space-y-4 text-xs sm:text-sm text-card-light-foreground/75 leading-relaxed font-semibold">
                  <p>
                    Battle For Champions (BFC) is Mauritius&rsquo; premier professional combat sports promotion, established to bring together the finest mixed martial artists, kickboxers, and jiu-jitsu practitioners from the Indian Ocean region.
                  </p>
                  <p>
                    Founded on the principles of sporting integrity, athlete safety, and high-octane entertainment, BFC provides fighters with an international-standard cage arena, certified medical staff, sanctioned officiating, and global broadcast distribution.
                  </p>
                  <p>
                    From grassroots contenders striving for their maiden pro bout to decorated black belts defending championship gold, BFC is the proving ground where dedication meets the spotlight.
                  </p>
                </div>

                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="subscribe-cut inline-flex h-11 sm:h-12 items-center gap-2 bg-primary px-8 text-xs font-black uppercase tracking-wider text-white shadow-fight transition-all duration-300 hover:bg-primary-strong hover:scale-105"
                  >
                    Contact Us
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 3. PARTNER / BRAND LOGOS ROW (LIGHT THEMED)                */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pb-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-12 opacity-75">
              {partnerLogos.map((p) => (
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
          </ScrollReveal>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 4. RED/DARK CINEMATIC VIDEO CTA SECTION (TORN EDGES)       */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-black py-24 sm:py-36 md:py-44 text-center">
        {/* Top Torn Edge */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 z-20 overflow-hidden leading-none select-none">
          <svg
            viewBox="0 0 1024 26"
            fill="currentColor"
            preserveAspectRatio="none"
            className="h-7 sm:h-11 md:h-14 lg:h-16 w-full text-card-light"
            aria-hidden="true"
          >
            <path d={TOP_TORN_PATH} />
          </svg>
        </div>

        {/* Background photo & intense red lighting */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/bfc-cage-arena.jpg"
            alt="BFC Octagon Fight Night"
            className="h-full w-full object-cover object-center opacity-30 filter brightness-90 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-primary/25 to-black" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.45)_0%,transparent_75%)]" />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            {/* Glowing Red Play Button */}
            <div className="mx-auto mb-8 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-primary text-white shadow-[0_0_50px_rgba(239,68,68,0.8)] transition-all duration-300 hover:scale-115 hover:bg-primary-strong cursor-pointer">
              <Play className="h-8 w-8 sm:h-10 sm:w-10 fill-current ml-1" />
            </div>

            <p className="text-[11px] sm:text-xs font-black uppercase tracking-[0.35em] text-foreground/80 mb-3">
              STEP INTO THE CAGE
            </p>

            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-[0.92]">
              SEE HOW BFC TAKES YOUR
              <br />
              FIGHT NIGHT ONLINE
            </h2>
          </ScrollReveal>
        </div>

        {/* Bottom Torn Edge */}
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
      {/* 5. TESTIMONIALS (3-COLUMN CLEAN CARDS WITH 5 STARS)         */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pt-14 sm:pt-20 pb-16 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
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

      {/* ────────────────────────────────────────────────────────── */}
      {/* 6. MEET OUR TEAM SECTION                                    */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pb-24 sm:pb-36">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-10 sm:mb-14">
              <p className="flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
                <span
                  aria-hidden="true"
                  className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
                />
                Staff
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-card-light-foreground">
                Meet Our Team
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {teamMembers.map((member) => (
                <article
                  key={member.name}
                  className="group flex flex-col bg-white border border-card-light-foreground/15 shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/50"
                >
                  {/* Angled Upper Cut Photo Container */}
                  <div
                    className="relative h-72 sm:h-84 md:h-92 bg-card-light overflow-hidden"
                    style={{
                      clipPath: "polygon(0 0, 100% 0, 100% 88%, 0 100%)",
                    }}
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top filter contrast-105 transition-transform duration-500 ease-out group-hover:scale-106"
                    />
                  </div>

                  {/* Card Content & Details */}
                  <div className="p-6 sm:p-7 flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-black uppercase tracking-tight text-card-light-foreground group-hover:text-primary transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-[10px] font-black uppercase tracking-widest text-primary mt-0.5">
                        {member.role}
                      </p>
                      <p className="mt-3 text-xs font-semibold text-card-light-foreground/60 leading-relaxed">
                        {member.bio}
                      </p>
                    </div>

                    {/* Social Icon Pills */}
                    <div className="mt-6 flex items-center gap-2 border-t border-card-light-foreground/10 pt-4">
                      {socialLinks.slice(0, 3).map(({ label, href, icon }) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} ${label}`}
                          className="flex h-8 w-8 items-center justify-center bg-card-light border border-card-light-foreground/15 text-card-light-foreground/75 transition-colors hover:bg-primary hover:text-white hover:border-primary"
                        >
                          {icon}
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 7. AUTHORITY, GOVERNANCE & REGULATORY E-E-A-T               */}
      {/* ────────────────────────────────────────────────────────── */}
      <section aria-labelledby="authority-heading" className="relative border-t border-border bg-surface-deep py-16 sm:py-24 text-foreground">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-10 sm:mb-12">
              <p className="flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
                <Shield className="h-4 w-4 text-primary" />
                Governance & Standards
              </p>
              <h2 id="authority-heading" className="mt-2 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight">
                Sanctioning & Authority
              </h2>
              <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-muted-foreground leading-relaxed">
                Battle For Champions operates under strict international martial arts protocols, governed by recognized national sporting federations and verified medical safety commissions in Mauritius.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border border-border/80 bg-surface-raised p-6 sm:p-7">
                <div className="flex items-center gap-3 mb-3">
                  <Swords className="h-6 w-6 text-primary" />
                  <h3 className="font-display text-xl font-black uppercase tracking-wide">
                    GAMMA Mauritius
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Official national sanctioning affiliate of the Global Association of Mixed Martial Arts (GAMMA). Standardized judging criteria, international unified MMA rules, and qualified refereeing.
                </p>
              </div>

              <div className="border border-border/80 bg-surface-raised p-6 sm:p-7">
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="h-6 w-6 text-primary" />
                  <h3 className="font-display text-xl font-black uppercase tracking-wide">
                    MBJJF Affiliation
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Sanctioned by the Mauritius Brazilian Jiu-Jitsu Federation (MBJJF). Certified rank verifications, IBJJF rule compliance, and authentic grappling super fights.
                </p>
              </div>

              <div className="border border-border/80 bg-surface-raised p-6 sm:p-7">
                <div className="flex items-center gap-3 mb-3">
                  <Trophy className="h-6 w-6 text-primary" />
                  <h3 className="font-display text-xl font-black uppercase tracking-wide">
                    Press & Operations
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Official media accreditation and press operations. For press passes, fighter interviews, or broadcast licensing, contact{" "}
                  <a href="mailto:press@bfcsports.mu" className="text-primary hover:underline font-semibold">
                    press@bfcsports.mu
                  </a>.
                </p>
              </div>
            </div>

            <div className="mt-8 border border-border/60 bg-black/40 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
              <div className="text-center sm:text-left">
                <p className="font-bold uppercase tracking-wider text-foreground">
                  Official Venue: Phoenix Gymnasium, Independence Avenue, Phoenix, Mauritius
                </p>
                <p className="text-muted-foreground mt-0.5">
                  General inquiries: contact@bfcsports.mu · Phone: +230 5252 0000 {/* TODO(content): verify official phone */}
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 border border-primary bg-primary px-5 py-2.5 font-display text-sm font-black uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary-strong"
              >
                Contact Organizers <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
