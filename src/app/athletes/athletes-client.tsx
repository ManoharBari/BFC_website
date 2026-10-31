"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHero, ScrollReveal } from "@/components/bfc/site";
import { athletes, images, type Athlete } from "@/lib/bfc-data";

// Exact ripped paper edge path matching reference design
const BOT_TORN_PATH =
  "M0,26 L0,15 L4,16 L8,16 L12,16 L16,16 L20,16 L24,14 L28,15 L32,15 L36,15 L40,15 L44,14 L48,13 L52,10 L56,13 L60,13 L64,13 L68,13 L72,13 L76,12 L80,13 L84,13 L88,13 L92,13 L96,13 L100,13 L104,12 L108,12 L112,12 L116,12 L120,12 L124,12 L128,12 L132,12 L136,12 L140,14 L144,15 L148,15 L152,15 L156,15 L160,14 L164,15 L168,14 L172,13 L176,13 L180,13 L184,12 L188,12 L192,12 L196,14 L200,14 L204,14 L208,13 L212,13 L216,14 L220,14 L224,14 L228,14 L232,14 L236,14 L240,13 L244,13 L248,13 L252,13 L256,13 L260,14 L264,15 L268,15 L272,15 L276,15 L280,15 L284,15 L288,15 L292,13 L296,15 L300,16 L304,16 L308,15 L312,16 L316,16 L320,15 L324,15 L328,15 L332,16 L336,16 L340,16 L344,15 L348,14 L352,14 L356,15 L360,15 L364,12 L368,12 L372,12 L376,14 L380,15 L384,15 L388,15 L392,15 L396,15 L400,15 L404,15 L408,15 L412,15 L416,15 L420,15 L424,14 L428,14 L432,15 L436,15 L440,15 L444,15 L448,15 L452,15 L456,15 L460,16 L464,16 L468,16 L472,15 L476,15 L480,14 L484,15 L488,15 L492,14 L496,14 L500,14 L504,14 L508,14 L512,14 L516,13 L520,14 L524,15 L528,15 L532,15 L536,15 L540,15 L544,15 L548,16 L552,14 L556,14 L560,13 L564,14 L568,14 L572,15 L576,14 L580,14 L584,14 L588,14 L592,12 L596,13 L600,13 L604,13 L608,13 L612,14 L616,15 L620,16 L624,15 L628,15 L632,15 L636,16 L640,15 L644,16 L648,16 L652,16 L656,16 L660,16 L664,15 L668,15 L672,15 L676,14 L680,15 L684,15 L688,15 L692,15 L696,16 L700,16 L704,14 L708,14 L712,13 L716,14 L720,14 L724,13 L728,13 L732,13 L736,13 L740,13 L744,14 L748,15 L752,14 L756,14 L760,15 L764,15 L768,15 L772,15 L776,15 L780,15 L784,14 L788,14 L792,14 L796,14 L800,13 L804,13 L808,13 L812,13 L816,12 L820,13 L824,13 L828,13 L832,13 L836,13 L840,13 L844,12 L848,11 L852,7 L856,7 L860,7 L864,7 L868,8 L872,8 L876,8 L880,8 L884,9 L888,14 L892,14 L896,14 L900,14 L904,13 L908,12 L912,13 L916,13 L920,14 L924,14 L928,14 L932,19 L936,19 L940,19 L944,19 L948,18 L952,19 L956,19 L960,18 L964,18 L968,16 L972,16 L976,16 L980,16 L984,16 L988,16 L992,16 L996,16 L1000,16 L1004,16 L1008,16 L1012,15 L1016,14 L1020,12 L1024,11 L1024,26 Z";

export function AthletesClient() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 12;

  // Pagination calculation
  const totalPages = Math.ceil(athletes.length / itemsPerPage) || 1;
  const paginatedAthletes = athletes.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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
              Athletes
            </h1>
          </ScrollReveal>

          {/* Breadcrumb matching reference image right-aligned */}
          <div className="text-[11px] font-black uppercase tracking-widest text-foreground/50 pb-2">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>{" "}
            / <span className="text-foreground/75">SportsPress</span> /{" "}
            <span className="text-primary font-black">Athletes</span>
          </div>
        </div>

        {/* Bottom Torn Paper Edge Transitioning Into Light Athletes Grid */}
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
      {/* 2. ATHLETE CARDS GRID (LIGHT THEMED SECTION)                */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pt-12 sm:pt-20 pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {paginatedAthletes.map((athlete, index) => {
              const isHighlight = index === 2; // e.g. Jamahal Hill highlighted in red on reference

              return (
                <ScrollReveal key={athlete.slug} delay={(index % 3) * 60}>
                  <Link
                    href={`/athletes/${athlete.slug}`}
                    className="group flex flex-col overflow-hidden bg-white border border-card-light-foreground/15 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/50"
                  >
                    {/* Upper Photo Box with Watermark Name & Flag */}
                    <div className="relative h-72 sm:h-80 md:h-92 overflow-hidden bg-white flex items-end justify-center">
                      {/* Large faint background name watermark (e.g. TYRESE WARD) */}
                      <span
                        aria-hidden
                        className="pointer-events-none select-none absolute inset-x-0 top-3 text-center font-display text-[4.8rem] sm:text-[5.5rem] md:text-[6.2rem] font-black uppercase leading-[0.78] tracking-tight text-card-light-foreground/[0.045] transition-all duration-500 group-hover:text-card-light-foreground/[0.09]"
                      >
                        {athlete.name}
                      </span>

                      {/* Small country flag indicator in top right */}
                      <span
                        className="absolute right-3.5 top-3.5 z-10 text-xs shadow-xs"
                        title="Mauritius"
                        aria-label="Mauritius"
                      >
                        🇲🇺
                      </span>

                      {/* Cutout Athlete Image */}
                      <img
                        src={athlete.image}
                        alt={athlete.name}
                        loading="lazy"
                        className="relative z-10 max-h-[92%] sm:max-h-[95%] w-auto max-w-none object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-106"
                      />
                    </div>

                    {/* V-Shape Inverted Cut Badge for Name */}
                    <div className="athlete-name-cut relative z-10 -mt-7 bg-white group-hover:bg-card-light px-4 pb-5 pt-9 sm:pt-10 text-center transition-colors duration-300">
                      <h3
                        className={`font-display text-2xl sm:text-3xl font-black uppercase leading-tight tracking-tight transition-colors duration-200 ${
                          isHighlight
                            ? "text-primary"
                            : "text-card-light-foreground group-hover:text-primary"
                        }`}
                      >
                        {athlete.name}
                      </h3>
                      <p className="mt-1 text-[10px] font-black uppercase tracking-[0.2em] text-card-light-foreground/50">
                        &ldquo;{athlete.nickname}&rdquo;
                      </p>
                    </div>

                    {/* Bottom Metadata Bar */}
                    <div className="flex items-center justify-between border-t border-card-light-foreground/15 px-4 sm:px-5 py-3 text-[10px] font-black uppercase tracking-wider text-card-light-foreground/60">
                      <span className="truncate">
                        {athlete.weight} · {athlete.discipline}
                      </span>
                      <span className="shrink-0 font-black text-card-light-foreground/80 group-hover:text-primary transition-colors">
                        {athlete.record.w} – {athlete.record.l} ({athlete.record.d})
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>

          {/* ──────────────────────────────────────────────────────── */}
          {/* Pagination Component (Exact match to reference image)     */}
          {/* ──────────────────────────────────────────────────────── */}
          <div className="mt-16 sm:mt-20 flex items-center justify-center gap-2">
            <button
              onClick={() => setCurrentPage(1)}
              className={`flex h-10 w-10 items-center justify-center text-xs font-black uppercase transition-all duration-200 ${
                currentPage === 1
                  ? "bg-primary text-white shadow-fight"
                  : "bg-white border border-card-light-foreground/20 text-card-light-foreground hover:bg-card-light hover:text-primary"
              }`}
            >
              1
            </button>
            {totalPages > 1 && (
              <button
                onClick={() => setCurrentPage(2)}
                className={`flex h-10 w-10 items-center justify-center text-xs font-black uppercase transition-all duration-200 ${
                  currentPage === 2
                    ? "bg-primary text-white shadow-fight"
                    : "bg-white border border-card-light-foreground/20 text-card-light-foreground hover:bg-card-light hover:text-primary"
                }`}
              >
                2
              </button>
            )}
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="flex h-10 items-center gap-1 bg-white border border-card-light-foreground/20 px-4 text-xs font-black uppercase tracking-wider text-card-light-foreground transition-all duration-200 hover:bg-card-light hover:text-primary disabled:opacity-40 disabled:pointer-events-none"
            >
              Next Page
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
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
