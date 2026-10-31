"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, ChevronDown, Check, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/bfc/site";

// Exact torn paper edge SVG matching design system
const TOP_TORN_PATH =
  "M0,0 L0,17 L4,16 L8,15 L12,14 L16,15 L20,15 L24,14 L28,14 L32,15 L36,15 L40,15 L44,14 L48,15 L52,13 L56,12 L60,11 L64,12 L68,12 L72,12 L76,12 L80,12 L84,12 L88,16 L92,16 L96,17 L100,18 L104,18 L108,18 L112,17 L116,17 L120,16 L124,16 L128,17 L132,23 L136,23 L140,23 L144,23 L148,23 L152,23 L156,23 L160,23 L164,23 L168,21 L172,18 L176,18 L180,18 L184,18 L188,18 L192,18 L196,17 L200,18 L204,18 L208,18 L212,18 L216,17 L220,17 L224,17 L228,17 L232,17 L236,16 L240,16 L244,15 L248,15 L252,15 L256,16 L260,17 L264,17 L268,16 L272,16 L276,18 L280,18 L284,18 L288,18 L292,18 L296,17 L300,16 L304,17 L308,16 L312,16 L316,15 L320,15 L324,15 L328,15 L332,16 L336,16 L340,17 L344,15 L348,15 L352,15 L356,15 L360,15 L364,15 L368,15 L372,15 L376,15 L380,15 L384,15 L388,15 L392,16 L396,15 L400,16 L404,16 L408,17 L412,18 L416,18 L420,18 L424,18 L428,17 L432,16 L436,17 L440,16 L444,16 L448,17 L452,17 L456,17 L460,17 L464,17 L468,15 L472,15 L476,15 L480,15 L484,15 L488,15 L492,16 L496,17 L500,17 L504,17 L508,16 L512,16 L516,17 L520,17 L524,16 L528,16 L532,16 L536,16 L540,15 L544,15 L548,15 L552,15 L556,15 L560,15 L564,15 L568,15 L572,15 L576,15 L580,15 L584,16 L588,16 L592,16 L596,16 L600,16 L604,16 L608,16 L612,16 L616,16 L620,16 L624,15 L628,15 L632,15 L636,16 L640,16 L644,18 L648,18 L652,19 L656,16 L660,15 L664,16 L668,17 L672,15 L676,15 L680,15 L684,15 L688,15 L692,15 L696,15 L700,15 L704,15 L708,15 L712,15 L716,15 L720,15 L724,18 L728,15 L732,15 L736,15 L740,15 L744,15 L748,15 L752,16 L756,17 L760,18 L764,18 L768,18 L772,18 L776,18 L780,17 L784,16 L788,17 L792,17 L796,17 L800,17 L804,18 L808,18 L812,17 L816,17 L820,17 L824,18 L828,18 L832,18 L836,18 L840,18 L844,17 L848,16 L852,16 L856,16 L860,16 L864,15 L868,15 L872,16 L876,16 L880,18 L884,18 L888,18 L892,18 L896,18 L900,18 L904,18 L908,18 L912,18 L916,18 L920,18 L924,18 L928,18 L932,18 L936,18 L940,18 L944,18 L948,18 L952,18 L956,18 L960,18 L964,21 L968,17 L972,17 L976,16 L980,16 L984,16 L988,16 L992,16 L996,15 L1000,14 L1004,14 L1008,14 L1012,15 L1016,15 L1020,16 L1024,16 L1024,0 Z";

const BOT_TORN_PATH =
  "M0,26 L0,15 L4,16 L8,16 L12,16 L16,16 L20,16 L24,14 L28,15 L32,15 L36,15 L40,15 L44,14 L48,13 L52,10 L56,13 L60,13 L64,13 L68,13 L72,13 L76,12 L80,13 L84,13 L88,13 L92,13 L96,13 L100,13 L104,12 L108,12 L112,12 L116,12 L120,12 L124,12 L128,12 L132,12 L136,12 L140,14 L144,15 L148,15 L152,15 L156,15 L160,14 L164,15 L168,14 L172,13 L176,13 L180,13 L184,12 L188,12 L192,12 L196,14 L200,14 L204,14 L208,13 L212,13 L216,14 L220,14 L224,14 L228,14 L232,14 L236,14 L240,13 L244,13 L248,13 L252,13 L256,13 L260,14 L264,15 L268,15 L272,15 L276,15 L280,15 L284,15 L288,15 L292,13 L296,15 L300,16 L304,16 L308,15 L312,16 L316,16 L320,15 L324,15 L328,15 L332,16 L336,16 L340,16 L344,15 L348,14 L352,14 L356,15 L360,15 L364,12 L368,12 L372,12 L376,14 L380,15 L384,15 L388,15 L392,15 L396,15 L400,15 L404,15 L408,15 L412,15 L416,15 L420,15 L424,14 L428,14 L432,15 L436,15 L440,15 L444,15 L448,15 L452,15 L456,15 L460,16 L464,16 L468,16 L472,15 L476,15 L480,14 L484,15 L488,15 L492,14 L496,14 L500,14 L504,14 L508,14 L512,14 L516,13 L520,14 L524,15 L528,15 L532,15 L536,15 L540,15 L544,15 L548,16 L552,14 L556,14 L560,13 L564,14 L568,14 L572,15 L576,14 L580,14 L584,14 L588,14 L592,12 L596,13 L600,13 L604,13 L608,13 L612,14 L616,15 L620,16 L624,15 L628,15 L632,15 L636,16 L640,15 L644,16 L648,16 L652,16 L656,16 L660,16 L664,15 L668,15 L672,15 L676,14 L680,15 L684,15 L688,15 L692,15 L696,16 L700,16 L704,14 L708,14 L712,13 L716,14 L720,14 L724,13 L728,13 L732,13 L736,13 L740,13 L744,14 L748,15 L752,14 L756,14 L760,15 L764,15 L768,15 L772,15 L776,15 L780,15 L784,14 L788,14 L792,14 L796,14 L800,13 L804,13 L808,13 L812,13 L816,12 L820,13 L824,13 L828,13 L832,13 L836,13 L840,13 L844,12 L848,11 L852,7 L856,7 L860,7 L864,7 L868,8 L872,8 L876,8 L880,8 L884,9 L888,14 L892,14 L896,14 L900,14 L904,13 L908,12 L912,13 L916,13 L920,14 L924,14 L928,14 L932,19 L936,19 L940,19 L944,19 L948,18 L952,19 L956,19 L960,18 L964,18 L968,16 L972,16 L976,16 L980,16 L984,16 L988,16 L992,16 L996,16 L1000,16 L1004,16 L1008,16 L1012,15 L1016,14 L1020,12 L1024,11 L1024,26 Z";

interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  currencySymbol: string;
  isPopular?: boolean;
  buttonText: string;
  features: string[];
}

const plans: PricingPlan[] = [
  {
    id: "starter",
    name: "STARTER",
    subtitle: "Best for new fighters, local gyms, and early-stage competitors",
    price: "39",
    currencySymbol: "$",
    buttonText: "BUY STARTER",
    features: [
      "Fighter or gym profile on BFC platform",
      "Basic promotion visibility on event pages",
      "Access to upcoming fight opportunities",
      "Fight record and stats management",
      "Standard platform support",
      "Inclusion in BFC network",
    ],
  },
  {
    id: "pro",
    name: "PRO",
    subtitle: "Best for active fighters, competitive teams, and growing MMA gyms",
    price: "79",
    currencySymbol: "$",
    isPopular: true,
    buttonText: "BUY PRO",
    features: [
      "Fighter or gym profile on BFC platform",
      "Basic promotion visibility on event pages",
      "Access to upcoming fight opportunities",
      "Fight record and stats management",
      "Standard platform support",
      "Inclusion in BFC network",
    ],
  },
  {
    id: "elite",
    name: "ELITE",
    subtitle: "Best for professional athletes, top-tier gyms, and official BFC partners",
    price: "129",
    currencySymbol: "$",
    buttonText: "BUY ELITE",
    features: [
      "Everything in Pro",
      "Premium positioning across BFC platforms",
      "Dedicated promotion and brand exposure",
      "Priority matchmaking and event access",
      "Direct communication with BFC management",
      "Priority support and exclusive opportunities",
    ],
  },
];

const faqs = [
  {
    q: "What is BFC?",
    a: "Battle For Champions (BFC) is Mauritius' premier combat sports organization, uniting elite MMA, Muay Thai, and Brazilian Jiu-Jitsu athletes, academies, and promotions under international competition standards.",
  },
  {
    q: "Where can I find match dates?",
    a: "All upcoming match schedules, weigh-in details, and fight cards are published on our Events and Fight Card pages, updated in real time as bouts are sanctioned.",
  },
  {
    q: "How can I buy tickets for an BFC event?",
    a: "Tickets can be purchased directly online through our Events page or at authorized arena ticket desks at Phoenix Gymnasium.",
  },
  {
    q: "How are fighters selected in BFC?",
    a: "Fighters are scouted through verified competition records, accredited gym nominations, regional trials, and our Contender series sanctioned by MBJJF and GAMMA.",
  },
  {
    q: "What rules does BFC follow?",
    a: "BFC adheres to the Unified Rules of Mixed Martial Arts, accredited professional Muay Thai rules, and IBJJF/MBJJF rules for submission grappling.",
  },
  {
    q: "Can fighters from other organizations compete in BFC?",
    a: "Yes. BFC regularly hosts international championship bouts welcoming competitors from Reunion, South Africa, Madagascar, Europe, and beyond.",
  },
  {
    q: "Are BFC events available to watch online?",
    a: "Yes. Every BFC championship fight night is broadcast live via our official broadcast partners and on-demand streaming portals.",
  },
  {
    q: "How do I apply to fight in BFC?",
    a: "Athletes and gym managers can submit fight records, medical clearances, and coach references through our Contact page under Fighter Inquiries.",
  },
];

export function PricingClient() {
  const [openFaq, setOpenFaq] = useState<number>(0);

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
            <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight text-white leading-none">
              Pricing
            </h1>
          </ScrollReveal>

          {/* Breadcrumb right-aligned matching reference image */}
          <div className="text-[11px] font-black uppercase tracking-widest text-foreground/50 pb-2">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>{" "}
            / <span className="text-foreground/75">Pages</span> /{" "}
            <span className="text-primary font-black">Pricing</span>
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
      {/* 2. PRICING THAT SCALES WITH YOU (3-TIER PRICING CARDS)     */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pt-14 sm:pt-20 pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            {/* Section Header */}
            <div className="text-center mb-12 sm:mb-16 max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-0 w-0 border-b-[7px] border-b-primary border-l-[4.5px] border-l-transparent border-r-[4.5px] border-r-transparent"
                />
                <p className="text-[11px] font-black uppercase tracking-[0.25em] text-primary">
                  Choose Your Plan
                </p>
              </div>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-card-light-foreground">
                Pricing That Scales With You
              </h2>
              <p className="mt-3 text-xs sm:text-sm font-semibold text-card-light-foreground/60 leading-relaxed">
                BFC helps combat athletes, gyms, and partners expand their reach with sanctioned competition, broadcast exposure, and dedicated promotion across the BFC network.
              </p>
            </div>

            {/* 3 Pricing Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
              {plans.map((plan) => {
                const isPro = plan.isPopular;

                return (
                  <article
                    key={plan.id}
                    className={`flex flex-col justify-between p-7 sm:p-8 md:p-9 transition-all duration-300 hover:-translate-y-2 relative shadow-lg ${
                      isPro
                        ? "bg-black text-white"
                        : "bg-white text-card-light-foreground border border-card-light-foreground/15"
                    }`}
                    style={{
                      clipPath: "polygon(0 0, calc(100% - 36px) 0, 100% 36px, 100% 100%, 0 100%)",
                    }}
                  >
                    <div>
                      {/* Plan Name */}
                      <h3
                        className={`font-display text-xl sm:text-2xl font-black uppercase tracking-wider ${
                          isPro ? "text-white" : "text-card-light-foreground"
                        }`}
                      >
                        {plan.name}
                      </h3>

                      {/* Subtitle Description */}
                      <p
                        className={`mt-2 text-xs font-semibold leading-relaxed min-h-[36px] ${
                          isPro ? "text-white/60" : "text-card-light-foreground/60"
                        }`}
                      >
                        {plan.subtitle}
                      </p>

                      {/* Price */}
                      <div className="mt-6 flex items-baseline">
                        <span className="font-display text-2xl sm:text-3xl font-black">
                          {plan.currencySymbol}
                        </span>
                        <span className="font-display text-5xl sm:text-6xl font-black tracking-tight ml-0.5">
                          {plan.price}
                        </span>
                      </div>

                      {/* CTA Button with signature angled cut */}
                      <div className="mt-6">
                        <Link
                          href="/contact"
                          className={`subscribe-cut flex h-12 w-full items-center justify-center text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                            isPro
                              ? "bg-primary text-white shadow-fight hover:bg-primary-strong hover:scale-102"
                              : "border border-card-light-foreground/20 bg-white text-card-light-foreground hover:border-primary hover:bg-primary hover:text-white"
                          }`}
                        >
                          {plan.buttonText}
                        </Link>
                      </div>

                      {/* Feature Checklist */}
                      <ul className="mt-8 space-y-3.5 border-t border-current/15 pt-6 text-xs font-semibold">
                        {plan.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span
                              className={`h-1.5 w-1.5 rounded-full mt-1.5 shrink-0 ${
                                isPro ? "bg-primary" : "bg-card-light-foreground/60"
                              }`}
                            />
                            <span className={isPro ? "text-white/80" : "text-card-light-foreground/75"}>
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 3. CINEMATIC VIDEO CTA (FRAMED BY TORN EDGES)              */}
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

        {/* Background photo & red lighting */}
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
      {/* 4. EVERYTHING ABOUT BFC PLANS (ACCORDION FAQ)              */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pt-14 sm:pt-20 pb-24 sm:pb-36">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            {/* Section Header */}
            <div className="text-center mb-10 sm:mb-14">
              <div className="flex items-center justify-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-0 w-0 border-b-[7px] border-b-primary border-l-[4.5px] border-l-transparent border-r-[4.5px] border-r-transparent"
                />
                <p className="text-[11px] font-black uppercase tracking-[0.25em] text-primary">
                  Frequently Asked Questions
                </p>
              </div>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-card-light-foreground">
                Everything About BFC Plans
              </h2>
            </div>

            {/* Accordion FAQ Items */}
            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;

                return (
                  <div
                    key={faq.q}
                    className="border border-card-light-foreground/15 bg-white shadow-2xs overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:text-primary transition-colors"
                    >
                      <span className="font-display text-sm sm:text-base font-black uppercase text-card-light-foreground tracking-wide">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-card-light-foreground/60 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-primary" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm font-semibold text-card-light-foreground/75 leading-relaxed border-t border-card-light-foreground/10 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Torn Paper Edge Transitioning Into Dark Footer */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 overflow-hidden leading-none select-none">
          <svg
            viewBox="0 0 1024 26"
            fill="currentColor"
            preserveAspectRatio="none"
            className="h-7 sm:h-11 md:h-14 lg:h-16 w-full text-surface-deep"
            aria-hidden="true"
          >
            <path d={BOT_TORN_PATH} />
          </svg>
        </div>
      </section>
    </div>
  );
}

