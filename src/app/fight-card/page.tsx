import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/bfc/site";
import { TornEdgeBottom } from "@/components/bfc/arena-experience-section";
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
      "Full fight schedule, bout matchups and fight night details for Battle For Champions Mauritius.",
    images: ["/assets/og-image.jpg"],
  },
};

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
  const recentArticles = newsList.slice(0, 3);

  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Fight Card", url: "/fight-card" },
  ]);

  return (
    <div className="relative bg-background text-foreground">
      <JsonLd schema={[breadcrumbs, getSportsEventSchema()]} />

      {/* ────────────────────────────────────────────────────────── */}
      {/* 1. CINEMATIC FIGHT NIGHT HERO BANNER (MATCHES REFERENCE)  */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[480px] sm:min-h-[540px] md:min-h-[600px] flex flex-col justify-center items-center overflow-hidden bg-black pt-28 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 text-center">
        {/* Background photo & dark atmospheric cage arena overlays */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/bfc-cage-arena.jpg"
            alt="BFC Arena Octagon"
            className="h-full w-full object-cover object-center opacity-30 filter brightness-75 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/85" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.18)_0%,transparent_70%)] pointer-events-none" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center">
          <ScrollReveal className="w-full flex flex-col items-center">
            {/* Top Subtitle / Bout Segment */}
            <p className="text-[11px] sm:text-xs font-black uppercase tracking-[0.3em] text-white/60 mb-3">
              BFC FIGHT NIGHT · {mainBout.segment} · {mainBout.weight}
            </p>

            {/* Main Focal Headline: DARIUS KANE VS OMAR HADDAD Style */}
            <h1 className="font-display text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] font-black uppercase leading-[0.92] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
              {mainBout.left}{" "}
              <span className="text-primary italic">VS</span>{" "}
              {mainBout.right}
            </h1>

            {/* Location Subhead */}
            <p className="mt-3.5 sm:mt-4 text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.22em] text-white/70">
              {event.venue}
            </p>

            {/* Date & Time Chips */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-bold uppercase text-white/80">
              <span className="flex items-center gap-1.5 text-primary">
                <Calendar className="h-4 w-4" />
                <span className="text-white">{event.date}</span>
              </span>
              <span className="h-1 w-1 rounded-full bg-white/40" />
              <span className="flex items-center gap-1.5 text-primary">
                <Clock className="h-4 w-4" />
                <span className="text-white">{event.doors.replace("Doors ", "")}</span>
              </span>
            </div>

            {/* Action Buttons: Compact, Side-by-Side as in Reference */}
            <div className="mt-6 flex flex-row items-center justify-center gap-2.5 sm:gap-3">
              <Link
                href="/events"
                className="subscribe-cut inline-flex h-8 sm:h-9 items-center justify-center px-4 sm:px-5 text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-white border border-white/80 bg-transparent transition-all duration-300 hover:border-primary hover:bg-primary hover:shadow-[0_0_15px_rgba(239,68,68,0.5)] hover:-translate-y-0.5"
              >
                View Events
              </Link>
              <Link
                href="/pricing"
                className="subscribe-cut inline-flex h-8 sm:h-9 items-center justify-center px-4 sm:px-5 text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-white bg-primary transition-all duration-300 hover:bg-primary-strong hover:shadow-[0_0_20px_rgba(239,68,68,0.6)] hover:-translate-y-0.5"
              >
                Buy Tickets
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Torn Paper Edge Transitioning Into Light Content */}
        <TornEdgeBottom />
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 2. MATCHUPS BOUT LIST (HORIZONTAL ROWS AS IN REFERENCE)   */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground py-14 sm:py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="space-y-6 sm:space-y-8">
              {boutList.map((bout, idx) => (
                <article
                  key={`${bout.left}-${bout.right}-${idx}`}
                  className="group relative overflow-hidden bg-white border border-card-light-foreground/10 shadow-[0_2px_14px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(0,0,0,0.09)] hover:border-primary/30"
                >
                  {/* Top Segment Header Pill Bar */}
                  <div className="bg-[#f0f0f0] border-b border-card-light-foreground/8 py-2 px-4 text-center">
                    <p className="text-[10px] sm:text-xs font-black uppercase tracking-[0.25em] text-card-light-foreground/60">
                      {bout.weight} · {bout.segment} · {bout.discipline}
                    </p>
                  </div>

                  {/* Main Bout Matchup Row Content */}
                  <div className="relative grid grid-cols-1 md:grid-cols-12 items-center px-4 sm:px-8 py-6 sm:py-8 gap-6 md:gap-4">
                    {/* Left Fighter: Photo with Soft Circular Halo */}
                    <div className="md:col-span-3 flex justify-center order-1">
                      <div className="relative flex items-end justify-center w-40 sm:w-48 md:w-52 h-44 sm:h-52 md:h-60">
                        {/* Soft circular radial halo backdrop */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 m-auto w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-tr from-black/[0.07] to-transparent pointer-events-none -z-0"
                        />
                        <img
                          src={bout.leftImg}
                          alt={bout.left}
                          loading="lazy"
                          className="relative z-10 max-h-full w-auto object-contain object-bottom drop-shadow-[0_10px_20px_rgba(0,0,0,0.15)] transition-transform duration-500 ease-out group-hover:scale-106 group-hover:-translate-x-1"
                        />
                      </div>
                    </div>

                    {/* Center Column: Matchup Names, VS, Club Info & View Details Button */}
                    <div className="md:col-span-6 flex flex-col items-center justify-center text-center order-2 px-2">
                      {/* Fighter Names & VS */}
                      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                        <span className="font-display text-xl sm:text-2xl md:text-3xl font-black uppercase text-card-light-foreground">
                          {bout.left}
                        </span>
                        <span className="font-display text-sm sm:text-base font-black italic text-primary px-1">
                          VS
                        </span>
                        <span className="font-display text-xl sm:text-2xl md:text-3xl font-black uppercase text-card-light-foreground">
                          {bout.right}
                        </span>
                      </div>

                      {/* Teams & National Identity */}
                      <div className="mt-1.5 flex flex-wrap items-center justify-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-card-light-foreground/60">
                        <span className="flex items-center gap-1">
                          <span>🇲🇺</span> {bout.leftTeam}
                        </span>
                        <span>·</span>
                        <span className="text-primary font-black">{bout.division}</span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          {bout.rightTeam} <span>🇲🇺</span>
                        </span>
                      </div>

                      {/* View Details Button as seen in reference: < VIEW DETAILS > */}
                      <div className="mt-5">
                        <Link
                          href="/events"
                          className="subscribe-cut group/btn inline-flex items-center gap-2 border border-card-light-foreground/25 bg-white px-5 py-2 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] text-card-light-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white hover:shadow-[0_4px_16px_rgba(239,68,68,0.35)]"
                        >
                          <span>&lt; VIEW DETAILS &gt;</span>
                        </Link>
                      </div>
                    </div>

                    {/* Right Fighter: Photo with Soft Circular Halo (Mirrored) */}
                    <div className="md:col-span-3 flex justify-center order-3">
                      <div className="relative flex items-end justify-center w-40 sm:w-48 md:w-52 h-44 sm:h-52 md:h-60">
                        {/* Soft circular radial halo backdrop */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 m-auto w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-tr from-black/[0.07] to-transparent pointer-events-none -z-0"
                        />
                        <img
                          src={bout.rightImg}
                          alt={bout.right}
                          loading="lazy"
                          className="relative z-10 max-h-full w-auto object-contain object-bottom -scale-x-100 drop-shadow-[0_10px_20px_rgba(0,0,0,0.15)] transition-transform duration-500 ease-out group-hover:scale-x-[-1.06] group-hover:scale-y-106 group-hover:translate-x-1"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 3. RECENT NEWS SECTION (3 CARDS MATCHING REFERENCE IMAGE) */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            {/* Section Header */}
            <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
                  <span
                    aria-hidden="true"
                    className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
                  />
                  Articles
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-card-light-foreground">
                  Recent News
                </h2>
              </div>

              <Link
                href="/news"
                className="subscribe-cut inline-flex h-10 items-center gap-1.5 border border-card-light-foreground/30 bg-white px-5 text-[11px] font-bold uppercase tracking-wider text-card-light-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white self-start sm:self-auto"
              >
                View All News
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* 3 Articles Grid matching reference image */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {recentArticles.map((item) => (
                <article
                  key={item.slug}
                  className="group flex flex-col overflow-hidden bg-white border border-card-light-foreground/15 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-primary/50"
                >
                  {/* Thumbnail Image */}
                  <Link
                    href={`/news/${item.slug}`}
                    className="relative w-full aspect-[16/10] overflow-hidden bg-black block"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                  </Link>

                  {/* Content Container */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary">
                        {item.category}
                      </span>
                      <h3 className="mt-2 font-display text-lg sm:text-xl font-black uppercase leading-snug tracking-tight text-card-light-foreground transition-colors group-hover:text-primary">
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
