import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/bfc/site";
import { athletes as fallbackAthletes, results as fallbackResults, type Athlete } from "@/lib/bfc-data";
import { JsonLd } from "@/components/seo/json-ld";
import { getBreadcrumbSchema, getEventResultsSchema } from "@/lib/schema";
import { client } from "@/sanity/client";
import { RESULTS_QUERY, ATHLETES_QUERY } from "@/sanity/queries";
import { adaptResult, adaptAthlete } from "@/sanity/adapters";

export const metadata: Metadata = {
  title: "MMA Results & Titleholders Mauritius | BFC Results",
  description:
    "Official Battle For Champions (BFC) championship fight results, knockout and submission finishes, current division champions, and official bout scores.",
  alternates: {
    canonical: "https://bfcsports.mu/results",
  },
  openGraph: {
    title: "MMA Results & Titleholders Mauritius | BFC Results",
    description:
      "Official Battle For Champions (BFC) championship fight results, knockout and submission finishes, current division champions, and official bout scores.",
    url: "https://bfcsports.mu/results",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BFC Fight Results and Champions Mauritius",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MMA Results & Titleholders Mauritius | BFC Results",
    description:
      "Official fight results, championship titleholders, and rankings from Battle For Champions Mauritius.",
    images: ["/assets/og-image.jpg"],
  },
};

// Torn paper edge path matching reference design
const BOT_TORN_PATH =
  "M0,26 L0,15 L4,16 L8,16 L12,16 L16,16 L20,16 L24,14 L28,15 L32,15 L36,15 L40,15 L44,14 L48,13 L52,10 L56,13 L60,13 L64,13 L68,13 L72,13 L76,12 L80,13 L84,13 L88,13 L92,13 L96,13 L100,13 L104,12 L108,12 L112,12 L116,12 L120,12 L124,12 L128,12 L132,12 L136,12 L140,14 L144,15 L148,15 L152,15 L156,15 L160,14 L164,15 L168,14 L172,13 L176,13 L180,13 L184,12 L188,12 L192,12 L196,14 L200,14 L204,14 L208,13 L212,13 L216,14 L220,14 L224,14 L228,14 L232,14 L236,14 L240,13 L244,13 L248,13 L252,13 L256,13 L260,14 L264,15 L268,15 L272,15 L276,15 L280,15 L284,15 L288,15 L292,13 L296,15 L300,16 L304,16 L308,15 L312,16 L316,16 L320,15 L324,15 L328,15 L332,16 L336,16 L340,16 L344,15 L348,14 L352,14 L356,15 L360,15 L364,12 L368,12 L372,12 L376,14 L380,15 L384,15 L388,15 L392,15 L396,15 L400,15 L404,15 L408,15 L412,15 L416,15 L420,15 L424,14 L428,14 L432,15 L436,15 L440,15 L444,15 L448,15 L452,15 L456,15 L460,16 L464,16 L468,16 L472,15 L476,15 L480,14 L484,15 L488,15 L492,14 L496,14 L500,14 L504,14 L508,14 L512,14 L516,13 L520,14 L524,15 L528,15 L532,15 L536,15 L540,15 L544,15 L548,16 L552,14 L556,14 L560,13 L564,14 L568,14 L572,15 L576,14 L580,14 L584,14 L588,14 L592,12 L596,13 L600,13 L604,13 L608,13 L612,14 L616,15 L620,16 L624,15 L628,15 L632,15 L636,16 L640,15 L644,16 L648,16 L652,16 L656,16 L660,16 L664,15 L668,15 L672,15 L676,14 L680,15 L684,15 L688,15 L692,15 L696,16 L700,16 L704,14 L708,14 L712,13 L716,14 L720,14 L724,13 L728,13 L732,13 L736,13 L740,13 L744,14 L748,15 L752,14 L756,14 L760,15 L764,15 L768,15 L772,15 L776,15 L780,15 L784,14 L788,14 L792,14 L796,14 L800,13 L804,13 L808,13 L812,13 L816,12 L820,13 L824,13 L828,13 L832,13 L836,13 L840,13 L844,12 L848,11 L852,7 L856,7 L860,7 L864,7 L868,8 L872,8 L876,8 L880,8 L884,9 L888,14 L892,14 L896,14 L900,14 L904,13 L908,12 L912,13 L916,13 L920,14 L924,14 L928,14 L932,19 L936,19 L940,19 L944,19 L948,18 L952,19 L956,19 L960,18 L964,18 L968,16 L972,16 L976,16 L980,16 L984,16 L988,16 L992,16 L996,16 L1000,16 L1004,16 L1008,16 L1012,15 L1016,14 L1020,12 L1024,11 L1024,26 Z";

interface DivisionRanking {
  division: string;
  champion: Athlete;
  flag: string;
  contenders: { rank: number; name: string }[];
}

export default async function ResultsPage() {
  let athleteList = fallbackAthletes;
  let resultsList = fallbackResults;

  try {
    const [sanityResults, sanityAthletes] = await Promise.all([
      client.fetch(RESULTS_QUERY).catch(() => []),
      client.fetch(ATHLETES_QUERY).catch(() => []),
    ]);

    if (Array.isArray(sanityResults) && sanityResults.length > 0) {
      resultsList = sanityResults.map((r: any, i: number) => adaptResult(r, i));
    }
    if (Array.isArray(sanityAthletes) && sanityAthletes.length > 0) {
      athleteList = sanityAthletes.map((a: any, i: number) => adaptAthlete(a, i));
    }
  } catch {
    // Keep fallback
  }

  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Results", url: "/results" },
  ]);

  // Divisions setup matching the 3 red cards in the reference image
  const divisionRankings: DivisionRanking[] = [
    {
      division: "FEATHERWEIGHT",
      champion: athleteList[4] || athleteList[0], // Mateo Vargas
      flag: "🇲🇺",
      contenders: [
        { rank: 2, name: "Adrian Reyes" },
        { rank: 3, name: "Ethan Lee" },
        { rank: 4, name: "Kai Tanaka" },
        { rank: 5, name: "Andrei Petrov" },
        { rank: 6, name: "Leo Silva" },
        { rank: 7, name: "Marcus Cole" },
        { rank: 8, name: "Takeshi Yamamoto" },
      ],
    },
    {
      division: "LIGHTWEIGHT",
      champion: athleteList[1] || athleteList[0], // Darius Drake
      flag: "🇲🇺",
      contenders: [
        { rank: 1, name: "Tyrese Ward" },
        { rank: 3, name: "Ilia Topuria" },
        { rank: 4, name: "Max Donovan" },
        { rank: 5, name: "Noah Blake" },
        { rank: 6, name: "Rafael Cruz" },
        { rank: 7, name: "Kenji Sato" },
        { rank: 8, name: "Diego Serrano" },
      ],
    },
    {
      division: "WELTERWEIGHT",
      champion: athleteList[11] || athleteList[2], // John Mortem
      flag: "🇲🇺",
      contenders: [
        { rank: 2, name: "Jamahal Hill" },
        { rank: 3, name: "Kevin Holland" },
        { rank: 4, name: "Damian Novak" },
        { rank: 5, name: "Max Donovan" },
        { rank: 6, name: "Viktor Dragunov" },
        { rank: 7, name: "Darius Kane" },
        { rank: 8, name: "Omar Haddad" },
      ],
    },
  ];

  return (
    <div className="relative bg-background text-foreground">
      <JsonLd schema={[breadcrumbs, getEventResultsSchema(resultsList)]} />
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
              Results <span className="text-primary">&</span> Rankings
            </h1>
          </ScrollReveal>

          {/* Breadcrumb right-aligned matching reference image */}
          <div className="text-[11px] font-black uppercase tracking-widest text-foreground/50 pb-2">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>{" "}
            / <span className="text-foreground/75">Pages</span> /{" "}
            <span className="text-primary font-black">Results</span>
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
      {/* 2. THREE-COLUMN CHAMPION & RANKINGS LIST (LIGHT THEMED)     */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pt-12 sm:pt-20 pb-28 sm:pb-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {divisionRankings.map((col, idx) => (
              <ScrollReveal key={col.division} delay={idx * 80}>
                <article className="flex flex-col bg-white border border-card-light-foreground/15 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-primary/50">
                  {/* Top Red Champion Box */}
                  <div className="relative bg-primary text-white h-72 sm:h-84 md:h-92 flex flex-col justify-between p-4 overflow-hidden">
                    {/* Badge Pill Top-Left & Flag Top-Right */}
                    <div className="relative z-10 flex items-start justify-between">
                      <div className="bg-black/85 px-2 py-1 text-left leading-none shadow-xs">
                        <span className="block text-[8px] font-black uppercase tracking-widest text-primary">
                          {col.division}
                        </span>
                        <span className="block font-display text-[10px] font-black uppercase text-white mt-0.5">
                          CHAMPION
                        </span>
                      </div>

                      <span className="text-base" title="Mauritius" aria-label="Country">
                        {col.flag}
                      </span>
                    </div>

                    {/* Champion Photo Centered Bottom */}
                    <div className="absolute inset-0 flex items-end justify-center pt-8">
                      <img
                        src={col.champion.image}
                        alt={col.champion.name}
                        loading="lazy"
                        className="h-[88%] w-auto max-w-none object-contain object-bottom filter drop-shadow-[0_12px_20px_rgba(0,0,0,0.4)]"
                      />
                    </div>

                    {/* Champion Name Plate at Bottom of Red Box */}
                    <div className="relative z-10 bg-black text-center py-2.5 px-4 -mx-4 -mb-4">
                      <Link
                        href={`/athletes/${col.champion.slug}`}
                        className="font-display text-lg sm:text-xl font-black uppercase tracking-tight text-white hover:text-primary transition-colors block truncate"
                      >
                        {col.champion.name}
                      </Link>
                    </div>
                  </div>

                  {/* Contenders Table List (Ranks 1 to 8) */}
                  <div className="divide-y divide-card-light-foreground/10 bg-white">
                    {col.contenders.map((contender) => (
                      <div
                        key={contender.name}
                        className="flex items-center gap-4 px-5 py-3 text-xs font-bold transition-colors hover:bg-card-light"
                      >
                        <span className="w-5 text-center font-display font-black text-card-light-foreground/50 text-sm">
                          {contender.rank}
                        </span>
                        <span className="font-display text-sm font-bold uppercase text-card-light-foreground/90 tracking-wide truncate">
                          {contender.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          {/* ──────────────────────────────────────────────────────── */}
          {/* Optional: Recent Official Match Results Quick Reference   */}
          {/* ──────────────────────────────────────────────────────── */}
          <div className="mt-20 sm:mt-24">
            <ScrollReveal>
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
                    <span
                      aria-hidden="true"
                      className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
                    />
                    Event Results
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-4xl font-black uppercase tracking-tight text-card-light-foreground">
                    Latest Championship Results
                  </h3>
                </div>
              </div>

              <div className="overflow-x-auto bg-white border border-card-light-foreground/15 shadow-sm">
                <table className="w-full min-w-[650px] text-left text-xs">
                  <thead>
                    <tr className="bg-black text-white text-[10px] font-black uppercase tracking-widest border-b border-card-light-foreground/10">
                      <th className="px-5 py-3.5">Bout Segment</th>
                      <th className="px-5 py-3.5">Winner</th>
                      <th className="px-5 py-3.5">Opponent</th>
                      <th className="px-5 py-3.5">Division</th>
                      <th className="px-5 py-3.5">Method</th>
                      <th className="px-5 py-3.5">Round / Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-card-light-foreground/10 font-bold">
                    {resultsList.map((r, i) => (
                      <tr
                        key={r.winner}
                        className={`transition-colors hover:bg-card-light/60 ${
                          i % 2 === 0 ? "bg-white" : "bg-card-light/30"
                        }`}
                      >
                        <td className="px-5 py-3.5 text-primary uppercase font-black">{r.segment}</td>
                        <td className="px-5 py-3.5 font-display text-base font-black uppercase text-card-light-foreground">
                          {r.winner}
                        </td>
                        <td className="px-5 py-3.5 text-card-light-foreground/60 uppercase">{r.loser}</td>
                        <td className="px-5 py-3.5 text-card-light-foreground/75">{r.division}</td>
                        <td className="px-5 py-3.5 text-primary">{r.method}</td>
                        <td className="px-5 py-3.5 text-card-light-foreground/80">{r.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
