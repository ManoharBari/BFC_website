import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/bfc/site";
import { athletes as fallbackAthletes, bouts as fallbackBouts, event, images, news as fallbackNews } from "@/lib/bfc-data";
import { JsonLd } from "@/components/seo/json-ld";
import { getBreadcrumbSchema, getSportsEventSchema } from "@/lib/schema";
import { client } from "@/sanity/client";
import { BOUTS_QUERY, ATHLETES_QUERY, POSTS_QUERY } from "@/sanity/queries";
import { adaptBout, adaptAthlete } from "@/sanity/adapters";

export const metadata: Metadata = {
  title: "Official Fight Card Mauritius | BFC Bout Matchups",
  description:
    "Complete Battle For Champions fight card in Mauritius: Main Event, Co-Main Event, BJJ Super Fights & preliminary bouts at Phoenix Gymnasium.",
  alternates: {
    canonical: "https://bfcsports.mu/fight-card",
  },
  openGraph: {
    title: "Official Fight Card Mauritius | BFC Bout Matchups",
    description:
      "Complete Battle For Champions fight card in Mauritius: Main Event, Co-Main Event, BJJ Super Fights & preliminary bouts at Phoenix Gymnasium.",
    url: "https://bfcsports.mu/fight-card",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Official BFC Fight Card Mauritius",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Official Fight Card Mauritius | BFC Bout Matchups",
    description:
      "Tale of the tape, headliner comparison, and full fight schedule for Battle For Champions Mauritius.",
    images: ["/assets/og-image.jpg"],
  },
};

// Torn paper edge SVG path matching design system
const BOT_TORN_PATH =
  "M0,26 L0,15 L4,16 L8,16 L12,16 L16,16 L20,16 L24,14 L28,15 L32,15 L36,15 L40,15 L44,14 L48,13 L52,10 L56,13 L60,13 L64,13 L68,13 L72,13 L76,12 L80,13 L84,13 L88,13 L92,13 L96,13 L100,13 L104,12 L108,12 L112,12 L116,12 L120,12 L124,12 L128,12 L132,12 L136,12 L140,14 L144,15 L148,15 L152,15 L156,15 L160,14 L164,15 L168,14 L172,13 L176,13 L180,13 L184,12 L188,12 L192,12 L196,14 L200,14 L204,14 L208,13 L212,13 L216,14 L220,14 L224,14 L228,14 L232,14 L236,14 L240,13 L244,13 L248,13 L252,13 L256,13 L260,14 L264,15 L268,15 L272,15 L276,15 L280,15 L284,15 L288,15 L292,13 L296,15 L300,16 L304,16 L308,15 L312,16 L316,16 L320,15 L324,15 L328,15 L332,16 L336,16 L340,16 L344,15 L348,14 L352,14 L356,15 L360,15 L364,12 L368,12 L372,12 L376,14 L380,15 L384,15 L388,15 L392,15 L396,15 L400,15 L404,15 L408,15 L412,15 L416,15 L420,15 L424,14 L428,14 L432,15 L436,15 L440,15 L444,15 L448,15 L452,15 L456,15 L460,16 L464,16 L468,16 L472,15 L476,15 L480,14 L484,15 L488,15 L492,14 L496,14 L500,14 L504,14 L508,14 L512,14 L516,13 L520,14 L524,15 L528,15 L532,15 L536,15 L540,15 L544,15 L548,16 L552,14 L556,14 L560,13 L564,14 L568,14 L572,15 L576,14 L580,14 L584,14 L588,14 L592,12 L596,13 L600,13 L604,13 L608,13 L612,14 L616,15 L620,16 L624,15 L628,15 L632,15 L636,16 L640,15 L644,16 L648,16 L652,16 L656,16 L660,16 L664,15 L668,15 L672,15 L676,14 L680,15 L684,15 L688,15 L692,15 L696,16 L700,16 L704,14 L708,14 L712,13 L716,14 L720,14 L724,13 L728,13 L732,13 L736,13 L740,13 L744,14 L748,15 L752,14 L756,14 L760,15 L764,15 L768,15 L772,15 L776,15 L780,15 L784,14 L788,14 L792,14 L796,14 L800,13 L804,13 L808,13 L812,13 L816,12 L820,13 L824,13 L828,13 L832,13 L836,13 L840,13 L844,12 L848,11 L852,7 L856,7 L860,7 L864,7 L868,8 L872,8 L876,8 L880,8 L884,9 L888,14 L892,14 L896,14 L900,14 L904,13 L908,12 L912,13 L916,13 L920,14 L924,14 L928,14 L932,19 L936,19 L940,19 L944,19 L948,18 L952,19 L956,19 L960,18 L964,18 L968,16 L972,16 L976,16 L980,16 L984,16 L988,16 L992,16 L996,16 L1000,16 L1004,16 L1008,16 L1012,15 L1016,14 L1020,12 L1024,11 L1024,26 Z";

export default async function FightCardPage() {
  let boutList = fallbackBouts;
  let athleteList = fallbackAthletes;
  let newsList = fallbackNews;

  try {
    const [sanityBouts, sanityAthletes, sanityPosts] = await Promise.all([
      client.fetch(BOUTS_QUERY).catch(() => []),
      client.fetch(ATHLETES_QUERY).catch(() => []),
      client.fetch(POSTS_QUERY).catch(() => []),
    ]);

    if (Array.isArray(sanityBouts) && sanityBouts.length > 0) {
      boutList = sanityBouts.map((b: any, i: number) => adaptBout(b, i));
    }
    if (Array.isArray(sanityAthletes) && sanityAthletes.length > 0) {
      athleteList = sanityAthletes.map((a: any, i: number) => adaptAthlete(a, i));
    }
    if (Array.isArray(sanityPosts) && sanityPosts.length > 0) {
      newsList = sanityPosts.map((p: any) => ({
        slug: p.slug?.current || p._id,
        category: p.category || "News",
        title: p.title,
        date: p.publishedAt
          ? new Date(p.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
          : "Recent",
        image: p.mainImage?.asset?.url || fallbackNews[0].image,
      }));
    }
  } catch {
    // Keep fallback
  }

  const mainBout = boutList[0];
  const featuredArticles = newsList.slice(0, 4);
  const showcaseAthletes = athleteList.slice(0, 4);

  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Fight Card", url: "/fight-card" },
  ]);

  return (
    <div className="relative bg-background text-foreground">
      <JsonLd schema={[breadcrumbs, getSportsEventSchema()]} />
      {/* ────────────────────────────────────────────────────────── */}
      {/* 1. CINEMATIC HERO FIGHT COMPARISON (DARK THEMED)           */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[85vh] sm:min-h-[92vh] flex flex-col justify-end overflow-hidden bg-black pt-28 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
        {/* Background photo & atmospheric cage arena overlays */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/bfc-cage-arena.jpg"
            alt="BFC Arena Octagon"
            className="h-full w-full object-cover object-center opacity-30 filter brightness-75 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/85" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.2)_0%,transparent_70%)] pointer-events-none" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col items-center">
          <ScrollReveal className="w-full">
            {/* Header: LIVE Title & Matchup Headline */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-12">
              <span className="subscribe-cut bg-primary px-3 py-1 text-xs font-black uppercase tracking-wider text-white shadow-fight">
                LIVE BOUT
              </span>
              <h1 className="flex items-center gap-3 font-display text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
                <span>{mainBout.left}</span>
                <span className="text-xs sm:text-sm font-bold text-foreground/50 tracking-normal px-1">VS</span>
                <span>{mainBout.right}</span>
              </h1>
            </div>

            {/* Fighter Cutouts & Tale of the Tape Stats Bars */}
            <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 sm:gap-8">
              {/* Grouped Faceoff for Mobile & Tablet (Side-by-Side), flat on Desktop via lg:contents */}
              <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:contents order-1">
                {/* Left Fighter Cutout */}
                <div className="lg:col-span-3 flex justify-center lg:justify-end">
                  <div className="relative max-w-xs w-full">
                    <img
                      src={mainBout.leftImg}
                      alt={mainBout.left}
                      className="mx-auto h-52 xs:h-64 sm:h-80 md:h-96 w-auto max-w-full object-contain object-bottom filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.8)]"
                    />
                    <div className="text-center mt-2">
                      <p className="font-display text-base xs:text-lg sm:text-2xl font-black uppercase text-white truncate">
                        {mainBout.left}
                      </p>
                      <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-primary truncate">
                        {mainBout.leftTeam} · 🇲🇺 MU
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Fighter Cutout */}
                <div className="lg:col-span-3 flex justify-center lg:justify-start lg:order-3">
                  <div className="relative max-w-xs w-full">
                    <img
                      src={mainBout.rightImg}
                      alt={mainBout.right}
                      className="mx-auto h-52 xs:h-64 sm:h-80 md:h-96 w-auto max-w-full object-contain object-bottom -scale-x-100 filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.8)]"
                    />
                    <div className="text-center mt-2">
                      <p className="font-display text-base xs:text-lg sm:text-2xl font-black uppercase text-white truncate">
                        {mainBout.right}
                      </p>
                      <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-primary truncate">
                        {mainBout.rightTeam} · 🇲🇺 MU
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Center Head-to-Head Comparison Bars */}
              <div className="lg:col-span-6 flex flex-col justify-center space-y-5 sm:space-y-7 order-2 px-1 sm:px-6">
                {/* Metric 1: Significant Strikes */}
                <div>
                  <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider mb-2">
                    <span className="font-display text-sm sm:text-lg text-white">65 / 112 (58%)</span>
                    <span className="text-[9px] sm:text-[10px] text-foreground/60 tracking-wider sm:tracking-widest">SIGNIFICANT STRIKES</span>
                    <span className="font-display text-sm sm:text-lg text-white">42 / 104 (40%)</span>
                  </div>
                  <div className="flex h-2.5 w-full overflow-hidden bg-foreground/10 rounded-xs">
                    <div className="bg-primary h-full transition-all duration-700" style={{ width: "58%" }} />
                    <div className="bg-white/40 h-full transition-all duration-700" style={{ width: "42%" }} />
                  </div>
                </div>

                {/* Metric 2: Total Strikes */}
                <div>
                  <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider mb-2">
                    <span className="font-display text-sm sm:text-lg text-white">91 / 138 (66%)</span>
                    <span className="text-[9px] sm:text-[10px] text-foreground/60 tracking-wider sm:tracking-widest">TOTAL STRIKES</span>
                    <span className="font-display text-sm sm:text-lg text-white">63 / 125 (50%)</span>
                  </div>
                  <div className="flex h-2.5 w-full overflow-hidden bg-foreground/10 rounded-xs">
                    <div className="bg-primary h-full transition-all duration-700" style={{ width: "66%" }} />
                    <div className="bg-white/40 h-full transition-all duration-700" style={{ width: "34%" }} />
                  </div>
                </div>

                {/* Metric 3: Takedowns */}
                <div>
                  <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider mb-2">
                    <span className="font-display text-sm sm:text-lg text-white">3 / 4 (75%)</span>
                    <span className="text-[9px] sm:text-[10px] text-foreground/60 tracking-wider sm:tracking-widest">TAKEDOWNS</span>
                    <span className="font-display text-sm sm:text-lg text-white">0 / 2 (0%)</span>
                  </div>
                  <div className="flex h-2.5 w-full overflow-hidden bg-foreground/10 rounded-xs">
                    <div className="bg-primary h-full transition-all duration-700" style={{ width: "75%" }} />
                    <div className="bg-white/40 h-full transition-all duration-700" style={{ width: "25%" }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Match Outcomes Bar */}
            <div className="mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-8 sm:gap-14 text-center border-t border-foreground/10 pt-6">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-foreground/50">ROUND</p>
                <p className="font-display text-2xl sm:text-3xl font-black text-white">2</p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-foreground/50">TIME</p>
                <p className="font-display text-2xl sm:text-3xl font-black text-white">3:14 MIN</p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-foreground/50">METHOD</p>
                <p className="font-display text-2xl sm:text-3xl font-black text-primary">KNOCKOUT</p>
              </div>
            </div>
          </ScrollReveal>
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
      {/* 2. FEATURED NEWS SECTION (4 CARDS GRID)                    */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pt-14 sm:pt-20 pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            {/* Section Header */}
            <div className="mb-8 sm:mb-10 flex items-center justify-between">
              <div>
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
                  <span
                    aria-hidden="true"
                    className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
                  />
                  News
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-card-light-foreground">
                  Featured News
                </h2>
              </div>

              <Link
                href="/news"
                className="subscribe-cut inline-flex h-10 items-center gap-1.5 border border-card-light-foreground/20 bg-white px-4 text-[11px] font-bold uppercase tracking-wider text-card-light-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
              >
                View All News
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* 4 News Cards in 2x2 Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {featuredArticles.map((item) => (
                <article
                  key={item.slug}
                  className="group flex flex-col sm:flex-row overflow-hidden bg-white border border-card-light-foreground/15 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-primary/50"
                >
                  {/* Thumbnail Image */}
                  <Link
                    href={`/news/${item.slug}`}
                    className="relative w-full sm:w-1/2 shrink-0 aspect-[4/3] sm:aspect-auto overflow-hidden bg-black"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                  </Link>

                  {/* Content Container */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary">
                        {item.category}
                      </span>
                      <h3 className="mt-2 font-display text-xl sm:text-2xl font-black uppercase leading-snug tracking-tight text-card-light-foreground transition-colors group-hover:text-primary">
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

      {/* ────────────────────────────────────────────────────────── */}
      {/* 3. OUR ATHLETES SECTION (4 CARDS GRID)                     */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pb-24 sm:pb-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            {/* Section Header */}
            <div className="mb-8 sm:mb-10 flex items-center justify-between">
              <div>
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
                  <span
                    aria-hidden="true"
                    className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
                  />
                  Fighters
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-card-light-foreground">
                  Our Athletes
                </h2>
              </div>

              <Link
                href="/athletes"
                className="subscribe-cut inline-flex h-10 items-center gap-1.5 border border-card-light-foreground/20 bg-white px-4 text-[11px] font-bold uppercase tracking-wider text-card-light-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
              >
                View All Athletes
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* 4 Athlete Cards in a Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6">
              {showcaseAthletes.map((athlete) => (
                <Link
                  key={athlete.slug}
                  href={`/athletes/${athlete.slug}`}
                  className="group flex flex-col overflow-hidden bg-white border border-card-light-foreground/15 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/50"
                >
                  {/* Photo Container with Name Watermark & Flag */}
                  <div className="relative h-64 sm:h-72 overflow-hidden bg-white flex items-end justify-center">
                    <span
                      aria-hidden
                      className="pointer-events-none select-none absolute inset-x-0 top-3 text-center font-display text-[4.2rem] font-black uppercase leading-[0.78] tracking-tight text-card-light-foreground/[0.045] transition-all duration-500 group-hover:text-card-light-foreground/[0.09]"
                    >
                      {athlete.name}
                    </span>

                    <span
                      className="absolute right-3 top-3 z-10 text-xs shadow-xs"
                      title="Mauritius"
                      aria-label="Mauritius"
                    >
                      🇲🇺
                    </span>

                    <img
                      src={athlete.image}
                      alt={athlete.name}
                      loading="lazy"
                      className="relative z-10 max-h-[92%] w-auto max-w-none object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-106"
                    />
                  </div>

                  {/* V-Shape Inverted Cut for Fighter Name */}
                  <div className="athlete-name-cut relative z-10 -mt-6 bg-white group-hover:bg-card-light px-4 pb-4 pt-8 text-center transition-colors duration-300">
                    <h3 className="font-display text-xl font-black uppercase leading-tight tracking-tight text-card-light-foreground group-hover:text-primary transition-colors">
                      {athlete.name}
                    </h3>
                    <p className="mt-1 text-[9px] font-black uppercase tracking-[0.2em] text-card-light-foreground/50">
                      &ldquo;{athlete.nickname}&rdquo;
                    </p>
                  </div>

                  {/* Bottom Metadata Bar */}
                  <div className="flex items-center justify-between border-t border-card-light-foreground/15 px-4 py-2.5 text-[9px] font-black uppercase tracking-wider text-card-light-foreground/60">
                    <span className="truncate">{athlete.discipline}</span>
                    <span className="shrink-0 text-card-light-foreground/80 group-hover:text-primary transition-colors">
                      {athlete.record.w} – {athlete.record.l} ({athlete.record.d})
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
