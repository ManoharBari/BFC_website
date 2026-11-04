import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/bfc/site";
import { athletes, news } from "@/lib/bfc-data";
import { JsonLd } from "@/components/seo/json-ld";
import { getBreadcrumbSchema, getPersonAthleteSchema } from "@/lib/schema";
import { client } from "@/sanity/client";
import { ATHLETE_QUERY } from "@/sanity/queries";
import { adaptAthlete } from "@/sanity/adapters";

export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  let athleteSlugs = athletes.map((a) => a.slug);
  try {
    const sanitySlugs = await client.fetch<Array<{ slug: string }>>(
      `*[_type == "athlete" && defined(slug.current)]{ "slug": slug.current }`
    );
    if (sanitySlugs && sanitySlugs.length > 0) {
      athleteSlugs = Array.from(new Set([...athleteSlugs, ...sanitySlugs.map((s) => s.slug)]));
    }
  } catch {
    // Keep fallback
  }
  return athleteSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let a: any = null;
  try {
    const sanityDoc = await client.fetch(ATHLETE_QUERY, { slug });
    if (sanityDoc) {
      a = adaptAthlete(sanityDoc);
    }
  } catch {
    // Keep fallback
  }
  if (!a) {
    a = athletes.find((item) => item.slug === slug);
  }
  if (!a) {
    return {
      title: "Athlete Not Found | Battle For Champions",
      robots: "noindex",
    };
  }

  const title = `${a.name} (${a.nickname}) | BFC Fighter Profile`;
  const description = `${a.name} "${a.nickname}" fight record (${a.record.w}-${a.record.l}-${a.record.d}), ${a.discipline} ${a.weight} division, representing ${a.team} in BFC Mauritius.`;
  const canonicalUrl = `https://bfcsports.mu/athletes/${a.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | Battle For Champions`,
      description,
      url: canonicalUrl,
      type: "profile",
      images: [
        {
          url: a.image,
          alt: `${a.name} "${a.nickname}" - BFC Fighter Profile`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [a.image],
    },
  };
}

// Torn paper SVG paths matching reference image
const BOT_TORN_PATH =
  "M0,26 L0,15 L4,16 L8,16 L12,16 L16,16 L20,16 L24,14 L28,15 L32,15 L36,15 L40,15 L44,14 L48,13 L52,10 L56,13 L60,13 L64,13 L68,13 L72,13 L76,12 L80,13 L84,13 L88,13 L92,13 L96,13 L100,13 L104,12 L108,12 L112,12 L116,12 L120,12 L124,12 L128,12 L132,12 L136,12 L140,14 L144,15 L148,15 L152,15 L156,15 L160,14 L164,15 L168,14 L172,13 L176,13 L180,13 L184,12 L188,12 L192,12 L196,14 L200,14 L204,14 L208,13 L212,13 L216,14 L220,14 L224,14 L228,14 L232,14 L236,14 L240,13 L244,13 L248,13 L252,13 L256,13 L260,14 L264,15 L268,15 L272,15 L276,15 L280,15 L284,15 L288,15 L292,13 L296,15 L300,16 L304,16 L308,15 L312,16 L316,16 L320,15 L324,15 L328,15 L332,16 L336,16 L340,16 L344,15 L348,14 L352,14 L356,15 L360,15 L364,12 L368,12 L372,12 L376,14 L380,15 L384,15 L388,15 L392,15 L396,15 L400,15 L404,15 L408,15 L412,15 L416,15 L420,15 L424,14 L428,14 L432,15 L436,15 L440,15 L444,15 L448,15 L452,15 L456,15 L460,16 L464,16 L468,16 L472,15 L476,15 L480,14 L484,15 L488,15 L492,14 L496,14 L500,14 L504,14 L508,14 L512,14 L516,13 L520,14 L524,15 L528,15 L532,15 L536,15 L540,15 L544,15 L548,16 L552,14 L556,14 L560,13 L564,14 L568,14 L572,15 L576,14 L580,14 L584,14 L588,14 L592,12 L596,13 L600,13 L604,13 L608,13 L612,14 L616,15 L620,16 L624,15 L628,15 L632,15 L636,16 L640,15 L644,16 L648,16 L652,16 L656,16 L660,16 L664,15 L668,15 L672,15 L676,14 L680,15 L684,15 L688,15 L692,15 L696,16 L700,16 L704,14 L708,14 L712,13 L716,14 L720,14 L724,13 L728,13 L732,13 L736,13 L740,13 L744,14 L748,15 L752,14 L756,14 L760,15 L764,15 L768,15 L772,15 L776,15 L780,15 L784,14 L788,14 L792,14 L796,14 L800,13 L804,13 L808,13 L812,13 L816,12 L820,13 L824,13 L828,13 L832,13 L836,13 L840,13 L844,12 L848,11 L852,7 L856,7 L860,7 L864,7 L868,8 L872,8 L876,8 L880,8 L884,9 L888,14 L892,14 L896,14 L900,14 L904,13 L908,12 L912,13 L916,13 L920,14 L924,14 L928,14 L932,19 L936,19 L940,19 L944,19 L948,18 L952,19 L956,19 L960,18 L964,18 L968,16 L972,16 L976,16 L980,16 L984,16 L988,16 L992,16 L996,16 L1000,16 L1004,16 L1008,16 L1012,15 L1016,14 L1020,12 L1024,11 L1024,26 Z";

export default async function AthleteDetailPage({ params }: Props) {
  const { slug } = await params;
  let a: any = null;
  try {
    const sanityDoc = await client.fetch(ATHLETE_QUERY, { slug });
    if (sanityDoc) {
      a = adaptAthlete(sanityDoc);
    }
  } catch {
    // Keep fallback
  }
  if (!a) {
    a = athletes.find((item) => item.slug === slug);
  }

  if (!a) {
    notFound();
  }

  // Derive realistic display stats based on fighter's actual records
  const totalBouts = a.record.w + a.record.l + a.record.d;
  const winRate = totalBouts > 0 ? Math.round((a.record.w / totalBouts) * 100) : 0;
  const recentArticles = news.slice(0, 3);

  // Other fighters for opponent matchups in the Athlete Record section
  const opponent1 = athletes.find((f) => f.slug !== a.slug) || athletes[0];
  const opponent2 = athletes.find((f) => f.slug !== a.slug && f.slug !== opponent1.slug) || athletes[1];

  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Athletes", url: "/athletes" },
    { name: a.name, url: `/athletes/${a.slug}` },
  ]);

  return (
    <div className="relative bg-background text-foreground">
      <JsonLd schema={[breadcrumbs, getPersonAthleteSchema(a)]} />
      {/* ────────────────────────────────────────────────────────── */}
      {/* 1. CINEMATIC HERO PROFILE (DARK THEMED)                     */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[75vh] sm:min-h-[82vh] flex flex-col justify-end overflow-hidden bg-black pt-24 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
        {/* Background photo & atmospheric cage arena overlays */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/bfc-cage-arena.jpg"
            alt="BFC Arena Octagon"
            className="h-full w-full object-cover object-center opacity-30 filter brightness-75 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/85" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(239,68,68,0.18)_0%,transparent_60%)] pointer-events-none" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 items-end gap-8 pb-4">
          {/* Left Column: Fighter Large Cutout Image */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative max-w-md w-full">
              <img
                src={a.image}
                alt={a.name}
                className="mx-auto h-80 sm:h-96 md:h-[460px] lg:h-[530px] w-auto max-w-full object-contain object-bottom filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.8)]"
              />
            </div>
          </div>

          {/* Right Column: Fighter Header Details, Metrics & Vitals */}
          <div className="lg:col-span-7 flex flex-col justify-end pb-4">
            <ScrollReveal>
              <p className="text-[10px] sm:text-xs font-black uppercase tracking-[0.3em] text-foreground/60 mb-1">
                BFC CONTENDER
              </p>

              <h1 className="font-display text-3xl xs:text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-white leading-none">
                {a.name}
              </h1>

              <p className="mt-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-primary">
                {a.weight} · {a.record.w}-{a.record.l}-{a.record.d}
              </p>

              {/* 3 Large Stat Hero Counters (Matches Mockup 0 / 0 / 0 style) */}
              <div className="mt-6 sm:mt-8 grid grid-cols-3 gap-2 sm:gap-4 border-t border-b border-foreground/15 py-4 sm:py-6">
                <div>
                  <p className="font-display text-3xl xs:text-4xl sm:text-6xl font-black text-white leading-none">
                    {a.record.w}
                  </p>
                  <p className="mt-2 text-[8px] xs:text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-foreground/50 leading-tight">
                    TOTAL PRO WINS
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl xs:text-4xl sm:text-6xl font-black text-white leading-none">
                    {a.record.l}
                  </p>
                  <p className="mt-2 text-[8px] xs:text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-foreground/50 leading-tight">
                    PRO LOSSES
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl xs:text-4xl sm:text-6xl font-black text-white leading-none">
                    {a.record.d}
                  </p>
                  <p className="mt-2 text-[8px] xs:text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-foreground/50 leading-tight">
                    PRO DRAWS
                  </p>
                </div>
              </div>

              {/* Vitals Bar (Height, Weight, Reach, Nationality) */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-bold">
                <div>
                  <span className="block text-[10px] uppercase font-black text-foreground/50 tracking-wider">
                    HEIGHT
                  </span>
                  <span className="text-white text-sm sm:text-base font-display font-black">
                    178 CM
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-black text-foreground/50 tracking-wider">
                    WEIGHT
                  </span>
                  <span className="text-white text-sm sm:text-base font-display font-black">
                    70 KG
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-black text-foreground/50 tracking-wider">
                    REACH
                  </span>
                  <span className="text-white text-sm sm:text-base font-display font-black">
                    180 CM
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-black text-foreground/50 tracking-wider">
                    NATIONALITY
                  </span>
                  <span className="text-white text-xs sm:text-sm font-display font-bold flex items-center gap-1.5 mt-0.5">
                    🇲🇺 MAURITIUS
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Bottom Torn Paper Edge Transition Into Light Content Sections */}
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
      {/* 2. STATS & RECORDS SECTION (LIGHT THEMED)                   */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pt-12 sm:pt-16 pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            {/* Section Heading */}
            <div className="mb-8">
              <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
                <span
                  aria-hidden="true"
                  className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
                />
                Metrics
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-card-light-foreground">
                Stats & Records
              </h2>
            </div>

            {/* 4-Column Metric Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 bg-white border border-card-light-foreground/15 p-6 sm:p-8 shadow-sm">
              {/* Strike Rate */}
              <div className="border-b sm:border-b-0 sm:border-r border-card-light-foreground/10 pb-5 sm:pb-0 sm:pr-6">
                <h4 className="font-display text-xs font-black uppercase tracking-wider text-card-light-foreground/60 mb-3">
                  STRIKE RATE
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between font-bold">
                    <span className="text-card-light-foreground/60">STRIKES LANDED:</span>
                    <span className="font-display font-black text-sm">184</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span className="text-card-light-foreground/60">SIGNIFICANT:</span>
                    <span className="font-display font-black text-sm">126</span>
                  </div>
                </div>
              </div>

              {/* Wins by Method */}
              <div className="border-b sm:border-b-0 lg:border-r border-card-light-foreground/10 pb-5 sm:pb-0 sm:pr-6">
                <h4 className="font-display text-xs font-black uppercase tracking-wider text-card-light-foreground/60 mb-3">
                  WINS BY METHOD
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between font-bold">
                    <span className="text-card-light-foreground/60">KO / TKO:</span>
                    <span className="font-display font-black text-sm">4</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span className="text-card-light-foreground/60">SUBMISSION:</span>
                    <span className="font-display font-black text-sm">3</span>
                  </div>
                </div>
              </div>

              {/* Fight Duration */}
              <div className="border-b sm:border-b-0 sm:border-r border-card-light-foreground/10 pb-5 sm:pb-0 sm:pr-6">
                <h4 className="font-display text-xs font-black uppercase tracking-wider text-card-light-foreground/60 mb-3">
                  FIGHT DURATION
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between font-bold">
                    <span className="text-card-light-foreground/60">AVG FIGHT TIME:</span>
                    <span className="font-display font-black text-sm">8:24</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span className="text-card-light-foreground/60">FASTEST FINISH:</span>
                    <span className="font-display font-black text-sm">1:42</span>
                  </div>
                </div>
              </div>

              {/* Totals */}
              <div>
                <h4 className="font-display text-xs font-black uppercase tracking-wider text-card-light-foreground/60 mb-3">
                  TOTALS
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between font-bold">
                    <span className="text-card-light-foreground/60">TOTAL BOUTS:</span>
                    <span className="font-display font-black text-sm">{totalBouts}</span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span className="text-card-light-foreground/60">WIN PERCENTAGE:</span>
                    <span className="font-display font-black text-sm text-primary">{winRate}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Accuracy Cards (Striking Accuracy & Takedown Accuracy) */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Striking Accuracy */}
              <div className="bg-white border border-card-light-foreground/15 overflow-hidden shadow-sm">
                <div className="bg-black text-white px-6 py-3 font-display text-xs font-black uppercase tracking-wider">
                  STRIKING ACCURACY
                </div>
                <div className="p-6 sm:p-8 flex items-center justify-between gap-6">
                  {/* Circular visual representation */}
                  <div className="relative flex items-center justify-center shrink-0">
                    <svg className="w-24 h-24 transform -rotate-90">
                      <circle
                        cx="48"
                        cy="48"
                        r="38"
                        stroke="currentColor"
                        strokeWidth="7"
                        className="text-card-light-foreground/10"
                        fill="transparent"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r="38"
                        stroke="currentColor"
                        strokeWidth="7"
                        strokeDasharray={2 * Math.PI * 38}
                        strokeDashoffset={2 * Math.PI * 38 * (1 - 0.48)}
                        strokeLinecap="round"
                        className="text-primary"
                        fill="transparent"
                      />
                    </svg>
                    <span className="absolute font-display text-2xl font-black text-card-light-foreground">
                      48%
                    </span>
                  </div>

                  <div className="flex-1 space-y-3 text-xs font-bold">
                    <div>
                      <p className="text-[10px] uppercase font-black text-card-light-foreground/50">
                        TOTAL ATTEMPTS
                      </p>
                      <p className="font-display text-xl font-black">254</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-black text-card-light-foreground/50">
                        STRIKES LANDED
                      </p>
                      <p className="font-display text-xl font-black text-primary">122</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Takedown Accuracy */}
              <div className="bg-white border border-card-light-foreground/15 overflow-hidden shadow-sm">
                <div className="bg-black text-white px-6 py-3 font-display text-xs font-black uppercase tracking-wider">
                  TAKEDOWN ACCURACY
                </div>
                <div className="p-6 sm:p-8 flex items-center justify-between gap-6">
                  {/* Circular visual representation */}
                  <div className="relative flex items-center justify-center shrink-0">
                    <svg className="w-24 h-24 transform -rotate-90">
                      <circle
                        cx="48"
                        cy="48"
                        r="38"
                        stroke="currentColor"
                        strokeWidth="7"
                        className="text-card-light-foreground/10"
                        fill="transparent"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r="38"
                        stroke="currentColor"
                        strokeWidth="7"
                        strokeDasharray={2 * Math.PI * 38}
                        strokeDashoffset={2 * Math.PI * 38 * (1 - 0.65)}
                        strokeLinecap="round"
                        className="text-primary"
                        fill="transparent"
                      />
                    </svg>
                    <span className="absolute font-display text-2xl font-black text-card-light-foreground">
                      65%
                    </span>
                  </div>

                  <div className="flex-1 space-y-3 text-xs font-bold">
                    <div>
                      <p className="text-[10px] uppercase font-black text-card-light-foreground/50">
                        TAKEDOWN ATTEMPTS
                      </p>
                      <p className="font-display text-xl font-black">17</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-black text-card-light-foreground/50">
                        SUCCESSFUL TAKEDOWNS
                      </p>
                      <p className="font-display text-xl font-black text-primary">11</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 3. ATHLETE RECORD (FIGHT HISTORY CARDS)                    */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            {/* Section Heading */}
            <div className="mb-8">
              <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
                <span
                  aria-hidden="true"
                  className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
                />
                History
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-card-light-foreground">
                Athlete Record
              </h2>
            </div>

            {/* Fight Cards Grid matching reference */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {/* Bout Card 1 */}
              <article className="bg-white border border-card-light-foreground/15 overflow-hidden shadow-sm">
                {/* Side by Side Fighter Photos Box */}
                <div className="relative bg-black h-48 sm:h-56 flex items-end justify-between px-6 pt-4 overflow-hidden">
                  <img
                    src={a.image}
                    alt={a.name}
                    className="h-[95%] w-auto object-contain object-bottom"
                  />
                  <img
                    src={opponent1.image}
                    alt={opponent1.name}
                    className="h-[95%] w-auto object-contain object-bottom -scale-x-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Bout Information */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-1.5 text-xs font-black text-primary uppercase">
                    <span className="inline-block h-2 w-2 rounded-full bg-primary" />
                    <span>MAIN CARD</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-black uppercase tracking-tight text-card-light-foreground">
                    {a.name} <span className="text-primary">VS</span> {opponent1.name}
                  </h3>

                  {/* Bout Sub-stats (Round, Time, Method) */}
                  <div className="mt-4 grid grid-cols-3 gap-2 border-t border-card-light-foreground/10 pt-4 text-center">
                    <div>
                      <p className="text-[9px] font-black uppercase text-card-light-foreground/50">ROUND</p>
                      <p className="font-display text-base font-black">2</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-black uppercase text-card-light-foreground/50">TIME</p>
                      <p className="font-display text-base font-black">3:14</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-black uppercase text-card-light-foreground/50">METHOD</p>
                      <p className="font-display text-base font-black text-primary">SUBMISSION</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <Link
                      href="/fight-card"
                      className="subscribe-cut flex h-10 items-center justify-center border border-card-light-foreground/20 text-[11px] font-bold uppercase tracking-wider hover:border-primary hover:text-primary transition-colors"
                    >
                      Fight Details
                    </Link>
                    <Link
                      href="/events/bfc-2026"
                      className="subscribe-cut flex h-10 items-center justify-center bg-black text-white text-[11px] font-bold uppercase tracking-wider hover:bg-primary transition-colors"
                    >
                      Watch Bout
                    </Link>
                  </div>
                </div>
              </article>

              {/* Bout Card 2 */}
              <article className="bg-white border border-card-light-foreground/15 overflow-hidden shadow-sm">
                {/* Side by Side Fighter Photos Box */}
                <div className="relative bg-black h-48 sm:h-56 flex items-end justify-between px-6 pt-4 overflow-hidden">
                  <img
                    src={opponent2.image}
                    alt={opponent2.name}
                    className="h-[95%] w-auto object-contain object-bottom"
                  />
                  <img
                    src={a.image}
                    alt={a.name}
                    className="h-[95%] w-auto object-contain object-bottom -scale-x-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Bout Information */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-1.5 text-xs font-black text-primary uppercase">
                    <span className="inline-block h-2 w-2 rounded-full bg-primary" />
                    <span>CO-MAIN EVENT</span>
                  </div>

                  <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-black uppercase tracking-tight text-card-light-foreground">
                    {opponent2.name} <span className="text-primary">VS</span> {a.name}
                  </h3>

                  {/* Bout Sub-stats (Round, Time, Method) */}
                  <div className="mt-4 grid grid-cols-3 gap-2 border-t border-card-light-foreground/10 pt-4 text-center">
                    <div>
                      <p className="text-[9px] font-black uppercase text-card-light-foreground/50">ROUND</p>
                      <p className="font-display text-base font-black">3</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-black uppercase text-card-light-foreground/50">TIME</p>
                      <p className="font-display text-base font-black">5:00</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-black uppercase text-card-light-foreground/50">METHOD</p>
                      <p className="font-display text-base font-black text-primary">DECISION</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <Link
                      href="/fight-card"
                      className="subscribe-cut flex h-10 items-center justify-center border border-card-light-foreground/20 text-[11px] font-bold uppercase tracking-wider hover:border-primary hover:text-primary transition-colors"
                    >
                      Fight Details
                    </Link>
                    <Link
                      href="/events/bfc-2026"
                      className="subscribe-cut flex h-10 items-center justify-center bg-black text-white text-[11px] font-bold uppercase tracking-wider hover:bg-primary transition-colors"
                    >
                      Watch Bout
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 4. RECENT NEWS SECTION (MATCHING REFERENCE EXACTLY)        */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            {/* Section Header */}
            <div className="mb-8 flex items-center justify-between">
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
      </section>
    </div>
  );
}
