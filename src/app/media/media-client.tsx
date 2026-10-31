"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Camera, Filter, Play } from "lucide-react";
import { ScrollReveal } from "@/components/bfc/site";
import { images } from "@/lib/bfc-data";

// Exact torn paper edge SVG matching design system
const BOT_TORN_PATH =
  "M0,26 L0,15 L4,16 L8,16 L12,16 L16,16 L20,16 L24,14 L28,15 L32,15 L36,15 L40,15 L44,14 L48,13 L52,10 L56,13 L60,13 L64,13 L68,13 L72,13 L76,12 L80,13 L84,13 L88,13 L92,13 L96,13 L100,13 L104,12 L108,12 L112,12 L116,12 L120,12 L124,12 L128,12 L132,12 L136,12 L140,14 L144,15 L148,15 L152,15 L156,15 L160,14 L164,15 L168,14 L172,13 L176,13 L180,13 L184,12 L188,12 L192,12 L196,14 L200,14 L204,14 L208,13 L212,13 L216,14 L220,14 L224,14 L228,14 L232,14 L236,14 L240,13 L244,13 L248,13 L252,13 L256,13 L260,14 L264,15 L268,15 L272,15 L276,15 L280,15 L284,15 L288,15 L292,13 L296,15 L300,16 L304,16 L308,15 L312,16 L316,16 L320,15 L324,15 L328,15 L332,16 L336,16 L340,16 L344,15 L348,14 L352,14 L356,15 L360,15 L364,12 L368,12 L372,12 L376,14 L380,15 L384,15 L388,15 L392,15 L396,15 L400,15 L404,15 L408,15 L412,15 L416,15 L420,15 L424,14 L428,14 L432,15 L436,15 L440,15 L444,15 L448,15 L452,15 L456,15 L460,16 L464,16 L468,16 L472,15 L476,15 L480,14 L484,15 L488,15 L492,14 L496,14 L500,14 L504,14 L508,14 L512,14 L516,13 L520,14 L524,15 L528,15 L532,15 L536,15 L540,15 L544,15 L548,16 L552,14 L556,14 L560,13 L564,14 L568,14 L572,15 L576,14 L580,14 L584,14 L588,14 L592,12 L596,13 L600,13 L604,13 L608,13 L612,14 L616,15 L620,16 L624,15 L628,15 L632,15 L636,16 L640,15 L644,16 L648,16 L652,16 L656,16 L660,16 L664,15 L668,15 L672,15 L676,14 L680,15 L684,15 L688,15 L692,15 L696,16 L700,16 L704,14 L708,14 L712,13 L716,14 L720,14 L724,13 L728,13 L732,13 L736,13 L740,13 L744,14 L748,15 L752,14 L756,14 L760,15 L764,15 L768,15 L772,15 L776,15 L780,15 L784,14 L788,14 L792,14 L796,14 L800,13 L804,13 L808,13 L812,13 L816,12 L820,13 L824,13 L828,13 L832,13 L836,13 L840,13 L844,12 L848,11 L852,7 L856,7 L860,7 L864,7 L868,8 L872,8 L876,8 L880,8 L884,9 L888,14 L892,14 L896,14 L900,14 L904,13 L908,12 L912,13 L916,13 L920,14 L924,14 L928,14 L932,19 L936,19 L940,19 L944,19 L948,18 L952,19 L956,19 L960,18 L964,18 L968,16 L972,16 L976,16 L980,16 L984,16 L988,16 L992,16 L996,16 L1000,16 L1004,16 L1008,16 L1012,15 L1016,14 L1020,12 L1024,11 L1024,26 Z";

interface MediaCardItem {
  id: string;
  type: "video" | "image";
  category: string;
  title: string;
  date: string;
  image: string;
  videoDuration?: string;
  photoCount?: string;
}

export function MediaClient() {
  const [activeFilter, setActiveFilter] = useState<"all" | "video" | "image">("all");
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Curated media collection with videos and image galleries
  const mediaList: MediaCardItem[] = [
    {
      id: "media-1",
      type: "video",
      category: "Combat",
      title: "Vinicius Oliveira and Bernardo Sopaj Combined for One Epic Round",
      date: "Jan 17, 2026",
      image: images.actionImage,
      videoDuration: "04:35",
    },
    {
      id: "media-2",
      type: "image",
      category: "Wrestling",
      title: "The Spirit of the Octagon with Unmatched Craftsmanship Rare",
      date: "Apr 2, 2026",
      image: images.trainingImage,
      photoCount: "24 Photos",
    },
    {
      id: "media-3",
      type: "video",
      category: "Fighter",
      title: "Fight Breakdown: How Jake Carter Almost Took Down Alex Silva",
      date: "Feb 24, 2026",
      image: images.newsImage2,
      videoDuration: "08:12",
    },
    {
      id: "media-4",
      type: "image",
      category: "Wrestling",
      title: "Alex Silva's Knockout Victory: The Fight That Shook the MMA World!",
      date: "Feb 20, 2026",
      image: images.heroImage,
      photoCount: "18 Photos",
    },
    {
      id: "media-5",
      type: "video",
      category: "Wrestling",
      title: "MMA Series is Back to Italy with the International Tour",
      date: "Feb 10, 2026",
      image: images.newsImage1,
      videoDuration: "12:40",
    },
    {
      id: "media-6",
      type: "image",
      category: "Wrestling",
      title: "The Evolution of Striking in MMA – From Karate to Knockouts",
      date: "Jan 11, 2026",
      image: images.actionImage,
      photoCount: "32 Photos",
    },
    {
      id: "media-7",
      type: "video",
      category: "Fighter",
      title: "Ground Game 101: Why Grappling Wins Fights in Modern MMA",
      date: "Dec 30, 2025",
      image: images.trainingImage,
      videoDuration: "06:15",
    },
    {
      id: "media-8",
      type: "image",
      category: "MMA",
      title: "Upcoming Fights You Can't Miss – The Hottest MMA Matchups of 2026",
      date: "Oct 12, 2025",
      image: images.newsImage2,
      photoCount: "15 Photos",
    },
  ];

  const filteredItems = mediaList.filter((item) => {
    if (activeFilter === "all") return true;
    return item.type === activeFilter;
  });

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
              Media 
            </h1>
          </ScrollReveal>

          {/* Breadcrumb right-aligned matching reference image */}
          <div className="text-[11px] font-black uppercase tracking-widest text-foreground/50 pb-2">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>{" "}
            / <span className="text-foreground/75">Media</span> /{" "}
            <span className="text-primary font-black"></span>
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
      {/* 2. MEDIA GRID 2 COLUMNS (EXACT MATCH TO REFERENCE)         */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pt-12 sm:pt-20 pb-28 sm:pb-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Subtle Category & Media Type Filter Pills */}
          <div className="mb-10 sm:mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-card-light-foreground/10 pb-5">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveFilter("all")}
                className={`subscribe-cut px-4 py-2 text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === "all"
                    ? "bg-primary text-white shadow-fight"
                    : "bg-white text-card-light-foreground hover:bg-card-light hover:text-primary border border-card-light-foreground/15"
                }`}
              >
                All Media
              </button>
              <button
                onClick={() => setActiveFilter("video")}
                className={`subscribe-cut px-4 py-2 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeFilter === "video"
                    ? "bg-primary text-white shadow-fight"
                    : "bg-white text-card-light-foreground hover:bg-card-light hover:text-primary border border-card-light-foreground/15"
                }`}
              >
                <Play className="h-3 w-3 fill-current" /> Videos
              </button>
              <button
                onClick={() => setActiveFilter("image")}
                className={`subscribe-cut px-4 py-2 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeFilter === "image"
                    ? "bg-primary text-white shadow-fight"
                    : "bg-white text-card-light-foreground hover:bg-card-light hover:text-primary border border-card-light-foreground/15"
                }`}
              >
                <Camera className="h-3 w-3" /> Photo Galleries
              </button>
            </div>

            <span className="text-xs font-black uppercase tracking-wider text-card-light-foreground/50">
              Showing {filteredItems.length} Stories
            </span>
          </div>

          {/* 2-Column Split Cards Grid matching reference mockup */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {filteredItems.map((item, index) => {
              const isVideo = item.type === "video";

              return (
                <ScrollReveal key={item.id} delay={(index % 2) * 80}>
                  <article className="group flex flex-col sm:flex-row overflow-hidden bg-white border border-card-light-foreground/15 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-primary/50">
                    {/* Media Thumbnail Container (Left Half) */}
                    <div className="relative w-full sm:w-1/2 shrink-0 aspect-[4/3] sm:aspect-auto overflow-hidden bg-black">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      />

                      {/* Video Play Overlay Button */}
                      {isVideo ? (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/40 transition-colors">
                          <span className="subscribe-cut flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center bg-primary text-primary-foreground shadow-[0_0_20px_rgba(239,68,68,0.6)] transition-all duration-300 group-hover:scale-115 group-hover:bg-primary-strong">
                            <Play className="h-5 w-5 sm:h-6 sm:w-6 fill-current ml-0.5" />
                          </span>
                        </div>
                      ) : (
                        <div className="absolute bottom-2.5 right-2.5 z-10 flex items-center gap-1 bg-black/75 backdrop-blur-xs px-2 py-1 text-[9px] font-black uppercase text-white shadow-xs">
                          <Camera className="h-3 w-3 text-primary" />
                          <span>{item.photoCount}</span>
                        </div>
                      )}

                      {/* Video duration tag */}
                      {isVideo && item.videoDuration && (
                        <span className="absolute bottom-2.5 right-2.5 z-10 bg-black/80 px-2 py-0.5 font-display text-[10px] font-black uppercase text-white">
                          {item.videoDuration}
                        </span>
                      )}
                    </div>

                    {/* Media Content (Right Half) */}
                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 md:p-8">
                      <div>
                        {/* Red Category Sub-title */}
                        <div className="flex items-center gap-1.5">
                          <span
                            aria-hidden="true"
                            className="inline-block h-0 w-0 border-b-[6px] border-b-primary border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent"
                          />
                          <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.25em] text-primary">
                            {item.category}
                          </p>
                        </div>

                        {/* High-Impact Headline */}
                        <h2 className="mt-2.5 sm:mt-3 font-display text-xl sm:text-2xl md:text-3xl font-black uppercase leading-snug tracking-tight text-card-light-foreground transition-colors duration-200 group-hover:text-primary">
                          {item.title}
                        </h2>
                      </div>

                      {/* Date & Metadata */}
                      <div className="mt-5 sm:mt-6 border-t border-card-light-foreground/10 pt-3 flex items-center justify-between text-[11px] font-bold text-card-light-foreground/50">
                        <span>{item.date}</span>
                        <span className="font-black uppercase tracking-wider text-card-light-foreground/75 group-hover:text-primary transition-colors flex items-center gap-1 text-[10px]">
                          {isVideo ? "Watch Video" : "View Gallery"}
                          <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </article>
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
            <button
              className="flex h-10 items-center gap-1 bg-white border border-card-light-foreground/20 px-4 text-xs font-black uppercase tracking-wider text-card-light-foreground transition-all duration-200 hover:bg-card-light hover:text-primary"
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

