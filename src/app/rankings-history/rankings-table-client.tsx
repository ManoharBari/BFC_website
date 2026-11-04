"use client";

import { useState } from "react";
import Link from "next/link";
import { Trophy, ChevronRight } from "lucide-react";

// Exact ripped/torn paper edge extracted from reference image
const BOT_TORN_PATH =
  "M0,26 L0,15 L4,16 L8,16 L12,16 L16,16 L20,16 L24,14 L28,15 L32,15 L36,15 L40,15 L44,14 L48,13 L52,10 L56,13 L60,13 L64,13 L68,13 L72,13 L76,12 L80,13 L84,13 L88,13 L92,13 L96,13 L100,13 L104,12 L108,12 L112,12 L116,12 L120,12 L124,12 L128,12 L132,12 L136,12 L140,14 L144,15 L148,15 L152,15 L156,15 L160,14 L164,15 L168,14 L172,13 L176,13 L180,13 L184,12 L188,12 L192,12 L196,14 L200,14 L204,14 L208,13 L212,13 L216,14 L220,14 L224,14 L228,14 L232,14 L236,14 L240,13 L244,13 L248,13 L252,13 L256,13 L260,14 L264,15 L268,15 L272,15 L276,15 L280,15 L284,15 L288,15 L292,13 L296,15 L300,16 L304,16 L308,15 L312,16 L316,16 L320,15 L324,15 L328,15 L332,16 L336,16 L340,16 L344,15 L348,14 L352,14 L356,15 L360,15 L364,12 L368,12 L372,12 L376,14 L380,15 L384,15 L388,15 L392,15 L396,15 L400,15 L404,15 L408,15 L412,15 L416,15 L420,15 L424,14 L428,14 L432,15 L436,15 L440,15 L444,15 L448,15 L452,15 L456,15 L460,16 L464,16 L468,16 L472,15 L476,15 L480,14 L484,15 L488,15 L492,14 L496,14 L500,14 L504,14 L508,14 L512,14 L516,13 L520,14 L524,15 L528,15 L532,15 L536,15 L540,15 L544,15 L548,16 L552,14 L556,14 L560,13 L564,14 L568,14 L572,15 L576,14 L580,14 L584,14 L588,14 L592,12 L596,13 L600,13 L604,13 L608,13 L612,14 L616,15 L620,16 L624,15 L628,15 L632,15 L636,16 L640,15 L644,16 L648,16 L652,16 L656,16 L660,16 L664,15 L668,15 L672,15 L676,14 L680,15 L684,15 L688,15 L692,15 L696,16 L700,16 L704,14 L708,14 L712,13 L716,14 L720,14 L724,13 L728,13 L732,13 L736,13 L740,13 L744,14 L748,15 L752,14 L756,14 L760,15 L764,15 L768,15 L772,15 L776,15 L780,15 L784,14 L788,14 L792,14 L796,14 L800,13 L804,13 L808,13 L812,13 L816,12 L820,13 L824,13 L828,13 L832,13 L836,13 L840,13 L844,12 L848,11 L852,7 L856,7 L860,7 L864,7 L868,8 L872,8 L876,8 L880,8 L884,9 L888,14 L892,14 L896,14 L900,14 L904,13 L908,12 L912,13 L916,13 L920,14 L924,14 L928,14 L932,19 L936,19 L940,19 L944,19 L948,18 L952,19 L956,19 L960,18 L964,18 L968,16 L972,16 L976,16 L980,16 L984,16 L988,16 L992,16 L996,16 L1000,16 L1004,16 L1008,16 L1012,15 L1016,14 L1020,12 L1024,11 L1024,26 Z";

function TornEdgeBottom() {
  return (
    <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 overflow-hidden leading-none select-none">
      <svg
        viewBox="0 0 1024 26"
        fill="currentColor"
        preserveAspectRatio="none"
        className="h-7 w-full text-card-light sm:h-11 md:h-14 lg:h-16"
        aria-hidden="true"
      >
        <path d={BOT_TORN_PATH} />
      </svg>
    </div>
  );
}

interface RankedFighter {
  pos: number;
  name: string;
  slug?: string;
  isChampion?: boolean;
  played: number;
  win: number;
  loss: number;
  draw: number;
  pts: string;
  winTko: number;
  winSub: number;
  winDec: number;
}

interface DivisionTable {
  id: string;
  division: string;
  weightClass: string;
  fighters: RankedFighter[];
}

const RANKING_DATA: DivisionTable[] = [
  {
    id: "featherweight",
    division: "FEATHERWEIGHT",
    weightClass: "145 LBS · 65.8 KG",
    fighters: [
      {
        pos: 1,
        name: "Max Donovan",
        slug: "max-donovan",
        isChampion: true,
        played: 7,
        win: 6,
        loss: 1,
        draw: 0,
        pts: "85.7",
        winTko: 4,
        winSub: 1,
        winDec: 1,
      },
      {
        pos: 2,
        name: "Adrian Reyes",
        played: 8,
        win: 7,
        loss: 1,
        draw: 0,
        pts: "87.5",
        winTko: 5,
        winSub: 1,
        winDec: 1,
      },
      {
        pos: 3,
        name: "Ethan Lee",
        played: 6,
        win: 5,
        loss: 1,
        draw: 0,
        pts: "83.3",
        winTko: 3,
        winSub: 2,
        winDec: 0,
      },
      {
        pos: 4,
        name: "Kai Tanaka",
        played: 9,
        win: 7,
        loss: 2,
        draw: 0,
        pts: "77.8",
        winTko: 4,
        winSub: 2,
        winDec: 1,
      },
      {
        pos: 5,
        name: "Andrei Petrov",
        played: 7,
        win: 5,
        loss: 2,
        draw: 0,
        pts: "71.4",
        winTko: 3,
        winSub: 1,
        winDec: 1,
      },
      {
        pos: 6,
        name: "Marcus Cole",
        slug: "marcus-cole",
        played: 10,
        win: 8,
        loss: 2,
        draw: 0,
        pts: "80.0",
        winTko: 6,
        winSub: 1,
        winDec: 1,
      },
      {
        pos: 7,
        name: "Mateo Vargas",
        slug: "mateo-vargas",
        played: 12,
        win: 10,
        loss: 2,
        draw: 0,
        pts: "83.3",
        winTko: 6,
        winSub: 3,
        winDec: 1,
      },
      {
        pos: 8,
        name: "Takeshi Yamamoto",
        played: 6,
        win: 4,
        loss: 2,
        draw: 0,
        pts: "66.7",
        winTko: 2,
        winSub: 1,
        winDec: 1,
      },
    ],
  },
  {
    id: "lightweight",
    division: "LIGHTWEIGHT",
    weightClass: "155 LBS · 70.3 KG",
    fighters: [
      {
        pos: 1,
        name: "Tyrese Ward",
        slug: "athlete-a",
        isChampion: true,
        played: 9,
        win: 8,
        loss: 1,
        draw: 0,
        pts: "88.9",
        winTko: 3,
        winSub: 5,
        winDec: 0,
      },
      {
        pos: 2,
        name: "Diego Serrano",
        played: 8,
        win: 7,
        loss: 1,
        draw: 0,
        pts: "87.5",
        winTko: 5,
        winSub: 1,
        winDec: 1,
      },
      {
        pos: 3,
        name: "Darius Drake",
        slug: "athlete-b",
        played: 9,
        win: 7,
        loss: 2,
        draw: 0,
        pts: "77.8",
        winTko: 4,
        winSub: 2,
        winDec: 1,
      },
      {
        pos: 4,
        name: "John Mortem",
        slug: "john-mortem",
        played: 15,
        win: 13,
        loss: 2,
        draw: 0,
        pts: "86.7",
        winTko: 8,
        winSub: 4,
        winDec: 1,
      },
      {
        pos: 5,
        name: "Noah Blake",
        slug: "noah-blake",
        played: 14,
        win: 11,
        loss: 3,
        draw: 0,
        pts: "78.6",
        winTko: 4,
        winSub: 5,
        winDec: 2,
      },
      {
        pos: 6,
        name: "Rafael Cruz",
        played: 8,
        win: 6,
        loss: 2,
        draw: 0,
        pts: "75.0",
        winTko: 3,
        winSub: 2,
        winDec: 1,
      },
      {
        pos: 7,
        name: "Kenji Sato",
        played: 7,
        win: 5,
        loss: 2,
        draw: 0,
        pts: "71.4",
        winTko: 2,
        winSub: 3,
        winDec: 0,
      },
      {
        pos: 8,
        name: "Marcus Cole",
        slug: "marcus-cole",
        played: 6,
        win: 4,
        loss: 2,
        draw: 0,
        pts: "66.7",
        winTko: 3,
        winSub: 0,
        winDec: 1,
      },
    ],
  },
  {
    id: "welterweight",
    division: "WELTERWEIGHT",
    weightClass: "170 LBS · 77.1 KG",
    fighters: [
      {
        pos: 1,
        name: "Jamahal Hill",
        slug: "athlete-c",
        isChampion: true,
        played: 10,
        win: 9,
        loss: 1,
        draw: 0,
        pts: "90.0",
        winTko: 5,
        winSub: 3,
        winDec: 1,
      },
      {
        pos: 2,
        name: "Kevin Holland",
        slug: "athlete-d",
        played: 9,
        win: 6,
        loss: 2,
        draw: 1,
        pts: "72.2",
        winTko: 4,
        winSub: 1,
        winDec: 1,
      },
      {
        pos: 3,
        name: "Leo Silva",
        slug: "leo-silva",
        played: 17,
        win: 14,
        loss: 3,
        draw: 0,
        pts: "82.4",
        winTko: 3,
        winSub: 9,
        winDec: 2,
      },
      {
        pos: 4,
        name: "Damian Novak",
        slug: "damian-novak",
        played: 11,
        win: 9,
        loss: 2,
        draw: 0,
        pts: "81.8",
        winTko: 4,
        winSub: 3,
        winDec: 2,
      },
      {
        pos: 5,
        name: "Viktor Dragunov",
        slug: "viktor-dragunov",
        played: 16,
        win: 12,
        loss: 4,
        draw: 0,
        pts: "75.0",
        winTko: 9,
        winSub: 1,
        winDec: 2,
      },
      {
        pos: 6,
        name: "Darius Kane",
        played: 8,
        win: 6,
        loss: 2,
        draw: 0,
        pts: "75.0",
        winTko: 4,
        winSub: 1,
        winDec: 1,
      },
      {
        pos: 7,
        name: "Omar Haddad",
        played: 7,
        win: 5,
        loss: 2,
        draw: 0,
        pts: "71.4",
        winTko: 3,
        winSub: 2,
        winDec: 0,
      },
      {
        pos: 8,
        name: "Andrei Petrov",
        played: 6,
        win: 4,
        loss: 2,
        draw: 0,
        pts: "66.7",
        winTko: 2,
        winSub: 1,
        winDec: 1,
      },
    ],
  },
];

export function RankingTableClient({
  initialTables,
}: {
  initialTables?: DivisionTable[];
} = {}) {
  const [activeFilter, setActiveFilter] = useState<string>("ALL");
  const tableData = initialTables && initialTables.length > 0 ? initialTables : RANKING_DATA;

  const displayedTables =
    activeFilter === "ALL"
      ? tableData
      : tableData.filter((t) => t.id === activeFilter);

  return (
    <>
      {/* 1. Hero Banner: Cage Arena + RANKING TABLE + Breadcrumb */}
      <section className="relative min-h-[46vh] sm:min-h-[50vh] flex flex-col justify-end overflow-hidden bg-black pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/bfc-cage-arena.jpg"
            alt="BFC Octagon Cage Arena Background"
            className="h-full w-full object-cover object-center brightness-60 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/85" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl xs:text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase leading-none tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
              RANKING TABLE
            </h1>
          </div>
          <div className="pb-2">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-white/60">
              <Link href="/" className="hover:text-primary transition-colors">
                HOME
              </Link>{" "}
              /{" "}
              <Link href="/rankings" className="hover:text-primary transition-colors">
                SPORTSPRESS
              </Link>{" "}
              /{" "}
              <span className="text-white">RANKING TABLE</span>
            </p>
          </div>
        </div>

        {/* Bottom Torn Paper Edge Divider */}
        <TornEdgeBottom />
      </section>

      {/* 2. Main Section: Stacked Division Tables */}
      <section className="relative bg-card-light text-card-light-foreground pt-14 sm:pt-20 pb-24 sm:pb-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Quick Division Filter Pills */}
          <div className="mb-10 sm:mb-14 flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => setActiveFilter("ALL")}
              className={`px-5 py-2 text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                activeFilter === "ALL"
                  ? "bg-primary text-white shadow-xs"
                  : "bg-white border border-card-light-foreground/20 text-card-light-foreground hover:border-primary"
              }`}
            >
              ALL DIVISIONS
            </button>
            {tableData.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveFilter(t.id)}
                className={`px-5 py-2 text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === t.id
                    ? "bg-primary text-white shadow-xs"
                    : "bg-white border border-card-light-foreground/20 text-card-light-foreground hover:border-primary"
                }`}
              >
                {t.division}
              </button>
            ))}
          </div>

          {/* Division Tables Stack */}
          <div className="space-y-16 sm:space-y-20 md:space-y-24">
            {displayedTables.map((table) => (
              <div key={table.id} className="space-y-4 sm:space-y-5">
                {/* Division Title (Center aligned matching reference) */}
                <div className="text-center">
                  <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-card-light-foreground">
                    {table.division}
                  </h2>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                    {table.weightClass}
                  </p>
                </div>

                {/* Mobile scroll hint */}
                <div className="flex md:hidden items-center justify-end text-[11px] font-bold text-card-light-foreground/50 gap-1 select-none pr-1">
                  <span>Swipe to view all stats</span>
                  <span className="text-primary">→</span>
                </div>

                {/* Table Card Container */}
                <div className="overflow-hidden border border-card-light-foreground/15 bg-white shadow-xs">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                      {/* High-Contrast Black Header Row */}
                      <thead>
                        <tr className="bg-black text-white text-[11px] font-black uppercase tracking-wider select-none">
                          <th scope="col" className="w-14 px-4 py-3.5 text-center">
                            POS
                          </th>
                          <th scope="col" className="px-5 py-3.5">
                            ATHLETE
                          </th>
                          <th scope="col" className="w-14 px-3 py-3.5 text-center">
                            P
                          </th>
                          <th scope="col" className="w-16 px-3 py-3.5 text-center">
                            WIN
                          </th>
                          <th scope="col" className="w-16 px-3 py-3.5 text-center text-primary">
                            LOSS
                          </th>
                          <th scope="col" className="w-16 px-3 py-3.5 text-center">
                            DRAW
                          </th>
                          <th scope="col" className="w-20 px-4 py-3.5 text-center">
                            PTS
                          </th>
                          <th scope="col" className="w-24 px-3 py-3.5 text-center">
                            WIN (TKO)
                          </th>
                          <th scope="col" className="w-24 px-3 py-3.5 text-center">
                            WIN (SUB)
                          </th>
                          <th scope="col" className="w-24 px-3 py-3.5 text-center">
                            WIN (DEC)
                          </th>
                        </tr>
                      </thead>

                      {/* Table Body */}
                      <tbody className="divide-y divide-card-light-foreground/10 text-card-light-foreground font-semibold">
                        {table.fighters.map((fighter) => (
                          <tr
                            key={fighter.name}
                            className={`transition-colors duration-150 hover:bg-black/[0.025] ${
                              fighter.isChampion ? "bg-amber-500/[0.04]" : ""
                            }`}
                          >
                            {/* POS */}
                            <td className="px-4 py-3.5 text-center font-display text-sm font-black">
                              <span
                                className={`inline-flex h-6 w-6 items-center justify-center text-xs font-black ${
                                  fighter.isChampion
                                    ? "bg-amber-500 text-black shadow-2xs"
                                    : "text-card-light-foreground/75"
                                }`}
                              >
                                {fighter.pos}
                              </span>
                            </td>

                            {/* ATHLETE */}
                            <td className="px-5 py-3.5">
                              <div className="flex items-center gap-2">
                                {fighter.slug ? (
                                  <Link
                                    href={`/athletes/${fighter.slug}`}
                                    className="font-display text-sm sm:text-base font-bold uppercase tracking-tight text-card-light-foreground hover:text-primary transition-colors flex items-center gap-1.5"
                                  >
                                    <span>{fighter.name}</span>
                                    {fighter.isChampion && (
                                      <span className="inline-flex items-center gap-1 bg-amber-500/15 border border-amber-500/40 px-1.5 py-0.5 text-[9px] font-black uppercase text-amber-700">
                                        <Trophy className="h-2.5 w-2.5" /> CHAMP
                                      </span>
                                    )}
                                  </Link>
                                ) : (
                                  <span className="font-display text-sm sm:text-base font-bold uppercase tracking-tight text-card-light-foreground">
                                    {fighter.name}
                                  </span>
                                )}
                              </div>
                            </td>

                            {/* P (Played) */}
                            <td className="px-3 py-3.5 text-center text-card-light-foreground/80">
                              {fighter.played}
                            </td>

                            {/* WIN */}
                            <td className="px-3 py-3.5 text-center font-bold text-card-light-foreground">
                              {fighter.win}
                            </td>

                            {/* LOSS (highlighted in red) */}
                            <td className="px-3 py-3.5 text-center font-bold text-primary">
                              {fighter.loss}
                            </td>

                            {/* DRAW */}
                            <td className="px-3 py-3.5 text-center text-card-light-foreground/60">
                              {fighter.draw}
                            </td>

                            {/* PTS */}
                            <td className="px-4 py-3.5 text-center font-mono font-bold text-card-light-foreground">
                              {fighter.pts}
                            </td>

                            {/* WIN (TKO) */}
                            <td className="px-3 py-3.5 text-center text-card-light-foreground/75">
                              {fighter.winTko}
                            </td>

                            {/* WIN (SUB) */}
                            <td className="px-3 py-3.5 text-center text-card-light-foreground/75">
                              {fighter.winSub}
                            </td>

                            {/* WIN (DEC) */}
                            <td className="px-3 py-3.5 text-center text-card-light-foreground/75">
                              {fighter.winDec}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Callout: Explore Athletes */}
          <div className="mt-16 sm:mt-20 border border-card-light-foreground/15 bg-white p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xs">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-primary">
                OFFICIAL BFC DIVISION ROSTER
              </span>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-black uppercase text-card-light-foreground">
                LOOKING FOR COMPLETE FIGHTER STATS & RECORDS?
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-card-light-foreground/70 max-w-xl">
                Browse detailed fighter profiles including strike accuracy, submission defense, weight division rankings, and complete bout histories.
              </p>
            </div>
            <Link
              href="/athletes"
              className="subscribe-cut inline-flex h-11 shrink-0 items-center gap-2 bg-primary px-6 text-xs font-black uppercase tracking-wider text-white hover:bg-primary-strong transition-colors"
            >
              View Athletes Roster <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

