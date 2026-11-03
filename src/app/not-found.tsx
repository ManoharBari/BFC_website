import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ScrollReveal } from "@/components/bfc/site";

// Exact torn paper edge SVG matching design system
const BOT_TORN_PATH =
  "M0,26 L0,15 L4,16 L8,16 L12,16 L16,16 L20,16 L24,14 L28,15 L32,15 L36,15 L40,15 L44,14 L48,13 L52,10 L56,13 L60,13 L64,13 L68,13 L72,13 L76,12 L80,13 L84,13 L88,13 L92,13 L96,13 L100,13 L104,12 L108,12 L112,12 L116,12 L120,12 L124,12 L128,12 L132,12 L136,12 L140,14 L144,15 L148,15 L152,15 L156,15 L160,14 L164,15 L168,14 L172,13 L176,13 L180,13 L184,12 L188,12 L192,12 L196,14 L200,14 L204,14 L208,13 L212,13 L216,14 L220,14 L224,14 L228,14 L232,14 L236,14 L240,13 L244,13 L248,13 L252,13 L256,13 L260,14 L264,15 L268,15 L272,15 L276,15 L280,15 L284,15 L288,15 L292,13 L296,15 L300,16 L304,16 L308,15 L312,16 L316,16 L320,15 L324,15 L328,15 L332,16 L336,16 L340,16 L344,15 L348,14 L352,14 L356,15 L360,15 L364,12 L368,12 L372,12 L376,14 L380,15 L384,15 L388,15 L392,15 L396,15 L400,15 L404,15 L408,15 L412,15 L416,15 L420,15 L424,14 L428,14 L432,15 L436,15 L440,15 L444,15 L448,15 L452,15 L456,15 L460,16 L464,16 L468,16 L472,15 L476,15 L480,14 L484,15 L488,15 L492,14 L496,14 L500,14 L504,14 L508,14 L512,14 L516,13 L520,14 L524,15 L528,15 L532,15 L536,15 L540,15 L544,15 L548,16 L552,14 L556,14 L560,13 L564,14 L568,14 L572,15 L576,14 L580,14 L584,14 L588,14 L592,12 L596,13 L600,13 L604,13 L608,13 L612,14 L616,15 L620,16 L624,15 L628,15 L632,15 L636,16 L640,15 L644,16 L648,16 L652,16 L656,16 L660,16 L664,15 L668,15 L672,15 L676,14 L680,15 L684,15 L688,15 L692,15 L696,16 L700,16 L704,14 L708,14 L712,13 L716,14 L720,14 L724,13 L728,13 L732,13 L736,13 L740,13 L744,14 L748,15 L752,14 L756,14 L760,15 L764,15 L768,15 L772,15 L776,15 L780,15 L784,14 L788,14 L792,14 L796,14 L800,13 L804,13 L808,13 L812,13 L816,12 L820,13 L824,13 L828,13 L832,13 L836,13 L840,13 L844,12 L848,11 L852,7 L856,7 L860,7 L864,7 L868,8 L872,8 L876,8 L880,8 L884,9 L888,14 L892,14 L896,14 L900,14 L904,13 L908,12 L912,13 L916,13 L920,14 L924,14 L928,14 L932,19 L936,19 L940,19 L944,19 L948,18 L952,19 L956,19 L960,18 L964,18 L968,16 L972,16 L976,16 L980,16 L984,16 L988,16 L992,16 L996,16 L1000,16 L1004,16 L1008,16 L1012,15 L1016,14 L1020,12 L1024,11 L1024,26 Z";

export default function NotFound() {
  return (
    <div className="relative bg-background text-foreground min-h-[82vh] sm:min-h-[88vh] flex flex-col justify-between">
      {/* ────────────────────────────────────────────────────────── */}
      {/* CINEMATIC 404 OCTAGON CAGE HERO (EXACT REFERENCE)          */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative flex-1 flex flex-col justify-center items-center overflow-hidden bg-black text-center pt-24 sm:pt-32 pb-24 sm:pb-32 px-4 sm:px-6 lg:px-8">
        {/* Background photo & cage arena overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/bfc-cage-arena.jpg"
            alt="BFC Arena Octagon"
            className="h-full w-full object-cover object-center opacity-45 filter brightness-75 contrast-125"
          />
          {/* Subtle fiery red radial lighting & vignette overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/85" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.22)_0%,transparent_65%)] pointer-events-none" />
        </div>

        {/* 404 Message Content */}
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          <ScrollReveal>
            {/* Small Glowing Red 404 Subtitle */}
            <p className="font-display text-base sm:text-lg font-black uppercase tracking-[0.25em] text-primary mb-2 shadow-xs">
              404
            </p>

            {/* Oversized High-Impact Headline */}
            <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight text-white leading-none">
              Page Not Found
            </h1>

            {/* Subtitle Message */}
            <p className="mt-4 sm:mt-5 text-xs sm:text-sm font-semibold text-foreground/75 max-w-md mx-auto">
              Sorry, we couldn&rsquo;t find the page you&rsquo;re looking for.
            </p>

            {/* Primary Action Button with Angled Cut */}
            <div className="mt-8 sm:mt-10">
              <Link
                href="/"
                className="subscribe-cut inline-flex h-12 items-center gap-2 bg-primary px-8 text-xs font-black uppercase tracking-wider text-white shadow-[0_0_25px_rgba(239,68,68,0.5)] transition-all duration-300 hover:bg-primary-strong hover:scale-105"
              >
                <ArrowLeft className="h-4 w-4" />
                Back Home
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* Signature Ripped Paper Tear Transition to Quick Links */}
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

      {/* Light Quick Help Section Seamlessly Blending into Footer */}
      <section className="bg-card-light text-card-light-foreground py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <p className="text-[11px] font-black uppercase tracking-[0.25em] text-primary">
            Looking for something else?
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {[
              { href: "/athletes", label: "Athletes" },
              { href: "/events", label: "Events" },
              { href: "/fight-card", label: "Fight Card" },
              { href: "/results", label: "Results" },
              { href: "/news", label: "News" },
              { href: "/contact", label: "Contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border border-card-light-foreground/20 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-card-light-foreground transition-all duration-200 hover:border-primary hover:bg-primary hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
