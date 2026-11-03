"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Athlete } from "@/lib/bfc-data";

// Exact ripped/torn paper edge extracted from reference image
const TOP_TORN_PATH =
  "M0,0 L0,17 L4,16 L8,15 L12,14 L16,15 L20,15 L24,14 L28,14 L32,15 L36,15 L40,15 L44,14 L48,15 L52,13 L56,12 L60,11 L64,12 L68,12 L72,12 L76,12 L80,12 L84,12 L88,16 L92,16 L96,17 L100,18 L104,18 L108,18 L112,17 L116,17 L120,16 L124,16 L128,17 L132,23 L136,23 L140,23 L144,23 L148,23 L152,23 L156,23 L160,23 L164,23 L168,21 L172,18 L176,18 L180,18 L184,18 L188,18 L192,18 L196,17 L200,18 L204,18 L208,18 L212,18 L216,17 L220,17 L224,17 L228,17 L232,17 L236,16 L240,16 L244,15 L248,15 L252,15 L256,16 L260,17 L264,17 L268,16 L272,16 L276,18 L280,18 L284,18 L288,18 L292,18 L296,17 L300,16 L304,17 L308,16 L312,16 L316,15 L320,15 L324,15 L328,15 L332,16 L336,16 L340,17 L344,15 L348,15 L352,15 L356,15 L360,15 L364,15 L368,15 L372,15 L376,15 L380,15 L384,15 L388,15 L392,16 L396,15 L400,16 L404,16 L408,17 L412,18 L416,18 L420,18 L424,18 L428,17 L432,16 L436,17 L440,16 L444,16 L448,17 L452,17 L456,17 L460,17 L464,17 L468,15 L472,15 L476,15 L480,15 L484,15 L488,15 L492,16 L496,17 L500,17 L504,17 L508,16 L512,16 L516,17 L520,17 L524,16 L528,16 L532,16 L536,16 L540,15 L544,15 L548,15 L552,15 L556,15 L560,15 L564,15 L568,15 L572,15 L576,15 L580,15 L584,16 L588,16 L592,16 L596,16 L600,16 L604,16 L608,16 L612,16 L616,16 L620,16 L624,15 L628,15 L632,15 L636,16 L640,16 L644,18 L648,18 L652,19 L656,16 L660,15 L664,16 L668,17 L672,15 L676,15 L680,15 L684,15 L688,15 L692,15 L696,15 L700,15 L704,15 L708,15 L712,15 L716,15 L720,15 L724,18 L728,15 L732,15 L736,15 L740,15 L744,15 L748,15 L752,16 L756,17 L760,18 L764,18 L768,18 L772,18 L776,18 L780,17 L784,16 L788,17 L792,17 L796,17 L800,17 L804,18 L808,18 L812,17 L816,17 L820,17 L824,18 L828,18 L832,18 L836,18 L840,18 L844,17 L848,16 L852,16 L856,16 L860,16 L864,15 L868,15 L872,16 L876,16 L880,18 L884,18 L888,18 L892,18 L896,18 L900,18 L904,18 L908,18 L912,18 L916,18 L920,18 L924,18 L928,18 L932,18 L936,18 L940,18 L944,18 L948,18 L952,18 L956,18 L960,18 L964,21 L968,17 L972,17 L976,16 L980,16 L984,16 L988,16 L992,16 L996,15 L1000,14 L1004,14 L1008,14 L1012,15 L1016,15 L1020,16 L1024,16 L1024,0 Z";

const BOT_TORN_PATH =
  "M0,26 L0,15 L4,16 L8,16 L12,16 L16,16 L20,16 L24,14 L28,15 L32,15 L36,15 L40,15 L44,14 L48,13 L52,10 L56,13 L60,13 L64,13 L68,13 L72,13 L76,12 L80,13 L84,13 L88,13 L92,13 L96,13 L100,13 L104,12 L108,12 L112,12 L116,12 L120,12 L124,12 L128,12 L132,12 L136,12 L140,14 L144,15 L148,15 L152,15 L156,15 L160,14 L164,15 L168,14 L172,13 L176,13 L180,13 L184,12 L188,12 L192,12 L196,14 L200,14 L204,14 L208,13 L212,13 L216,14 L220,14 L224,14 L228,14 L232,14 L236,14 L240,13 L244,13 L248,13 L252,13 L256,13 L260,14 L264,15 L268,15 L272,15 L276,15 L280,15 L284,15 L288,15 L292,13 L296,15 L300,16 L304,16 L308,15 L312,16 L316,16 L320,15 L324,15 L328,15 L332,16 L336,16 L340,16 L344,15 L348,14 L352,14 L356,15 L360,15 L364,12 L368,12 L372,12 L376,14 L380,15 L384,15 L388,15 L392,15 L396,15 L400,15 L404,15 L408,15 L412,15 L416,15 L420,15 L424,14 L428,14 L432,15 L436,15 L440,15 L444,15 L448,15 L452,15 L456,15 L460,16 L464,16 L468,16 L472,15 L476,15 L480,14 L484,15 L488,15 L492,14 L496,14 L500,14 L504,14 L508,14 L512,14 L516,13 L520,14 L524,15 L528,15 L532,15 L536,15 L540,15 L544,15 L548,16 L552,14 L556,14 L560,13 L564,14 L568,14 L572,15 L576,14 L580,14 L584,14 L588,14 L592,12 L596,13 L600,13 L604,13 L608,13 L612,14 L616,15 L620,16 L624,15 L628,15 L632,15 L636,16 L640,15 L644,16 L648,16 L652,16 L656,16 L660,16 L664,15 L668,15 L672,15 L676,14 L680,15 L684,15 L688,15 L692,15 L696,16 L700,16 L704,14 L708,14 L712,13 L716,14 L720,14 L724,13 L728,13 L732,13 L736,13 L740,13 L744,14 L748,15 L752,14 L756,14 L760,15 L764,15 L768,15 L772,15 L776,15 L780,15 L784,14 L788,14 L792,14 L796,14 L800,13 L804,13 L808,13 L812,13 L816,12 L820,13 L824,13 L828,13 L832,13 L836,13 L840,13 L844,12 L848,11 L852,7 L856,7 L860,7 L864,7 L868,8 L872,8 L876,8 L880,8 L884,9 L888,14 L892,14 L896,14 L900,14 L904,13 L908,12 L912,13 L916,13 L920,14 L924,14 L928,14 L932,19 L936,19 L940,19 L944,19 L948,18 L952,19 L956,19 L960,18 L964,18 L968,16 L972,16 L976,16 L980,16 L984,16 L988,16 L992,16 L996,16 L1000,16 L1004,16 L1008,16 L1012,15 L1016,14 L1020,12 L1024,11 L1024,26 Z";

function TornEdgeTop() {
  return (
    <div className="pointer-events-none absolute left-0 right-0 top-0 z-20 overflow-hidden leading-none select-none">
      <svg
        viewBox="0 0 1024 26"
        fill="currentColor"
        preserveAspectRatio="none"
        className="h-7 w-full text-card-light sm:h-11 md:h-14 lg:h-16"
        aria-hidden="true"
      >
        <path d={TOP_TORN_PATH} />
      </svg>
    </div>
  );
}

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

// Circular Flag Component for international athlete roster
function CountryFlag({ code }: { code?: string }) {
  switch (code) {
    case "GB":
      return (
        <svg viewBox="0 0 60 30" className="h-full w-full object-cover">
          <clipPath id="s">
            <path d="M0,0 v30 h60 v-30 z" />
          </clipPath>
          <clipPath id="t">
            <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
          </clipPath>
          <g clipPath="url(#s)">
            <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
            <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
            <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#t)" stroke="#C8102E" strokeWidth="4" />
            <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
            <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
          </g>
        </svg>
      );
    case "US":
      return (
        <svg viewBox="0 0 57 30" className="h-full w-full object-cover">
          <rect width="57" height="30" fill="#B22234" />
          <path d="M0,4.6h57 M0,9.2h57 M0,13.8h57 M0,18.4h57 M0,23h57 M0,27.6h57" stroke="#fff" strokeWidth="2.3" />
          <rect width="22.8" height="16.1" fill="#3C3B6E" />
          <circle cx="11.4" cy="8" r="4" fill="#fff" />
        </svg>
      );
    case "BR":
      return (
        <svg viewBox="0 0 50 35" className="h-full w-full object-cover">
          <rect width="50" height="35" fill="#009c3b" />
          <polygon points="25,4 46,17.5 25,31 4,17.5" fill="#ffdf00" />
          <circle cx="25" cy="17.5" r="7.5" fill="#002776" />
        </svg>
      );
    case "ID":
    case "MC":
      return (
        <svg viewBox="0 0 50 30" className="h-full w-full object-cover">
          <rect width="50" height="15" fill="#ce1126" />
          <rect y="15" width="50" height="15" fill="#ffffff" />
        </svg>
      );
    case "MU":
    default:
      return (
        <svg viewBox="0 0 60 40" className="h-full w-full object-cover">
          <rect width="60" height="10" fill="#ea2839" />
          <rect y="10" width="60" height="10" fill="#1a206d" />
          <rect y="20" width="60" height="10" fill="#ffd500" />
          <rect y="30" width="60" height="10" fill="#00a04b" />
        </svg>
      );
  }
}

const ATHLETE_FLAGS: Record<string, string> = {
  "athlete-a": "GB", // Tyrese Ward (Lightning)
  "athlete-b": "US", // Darius Drake / Kane (Stonefist)
  "athlete-c": "ID", // Jamahal Hill (Silent Storm)
  "athlete-d": "US", // Kevin Holland (Ironjaw)
  "mateo-vargas": "BR",
  "noah-blake": "US",
  "marcus-cole": "GB",
  "leo-silva": "BR",
  "max-donovan": "MU",
  "damian-novak": "US",
  "viktor-dragunov": "GB",
  "john-mortem": "MU",
};

export function TrendingAthletesCarousel({ athletes }: { athletes: Athlete[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const resumeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [thumbWidthPct, setThumbWidthPct] = useState(25);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [initialScrollLeft, setInitialScrollLeft] = useState(0);

  // Duplicate roster to enable seamless infinite scroll animation loop
  const duplicatedAthletes = [...athletes, ...athletes];

  // Update progress bar indicator
  const updateScrollProgress = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    if (half <= 0) return;

    const normalized = el.scrollLeft % half;
    const maxScroll = Math.max(1, half - el.clientWidth);
    const ratio = Math.min(1, Math.max(0, el.clientWidth / half));
    const computedThumb = Math.max(16, Math.min(50, ratio * 100));
    setThumbWidthPct(computedThumb);

    const currentProg = (normalized / maxScroll) * (100 - computedThumb);
    setScrollProgress(Math.max(0, Math.min(100 - computedThumb, currentProg)));
  }, []);

  // Smooth continuous auto-scrolling animation
  useEffect(() => {
    let animationFrameId: number;
    const speed = 0.75; // Smooth continuous glide velocity

    const loop = () => {
      if (!isPaused && !isDragging && scrollRef.current) {
        const el = scrollRef.current;
        const half = el.scrollWidth / 2;
        if (half > 0) {
          el.scrollLeft += speed;
          if (el.scrollLeft >= half) {
            el.scrollLeft -= half;
          }
          updateScrollProgress();
        }
      }
      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused, isDragging, updateScrollProgress]);

  useEffect(() => {
    updateScrollProgress();
    const handleResize = () => updateScrollProgress();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    };
  }, [updateScrollProgress]);

  // Click on the bottom rail to scrub to a position
  const handleRailClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    const scrollEl = scrollRef.current;
    if (!rail || !scrollEl) return;
    setIsPaused(true);
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);

    const rect = rail.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickRatio = Math.max(0, Math.min(1, clickX / rect.width));
    const half = scrollEl.scrollWidth / 2;
    const maxScroll = Math.max(0, half - scrollEl.clientWidth);

    scrollEl.scrollTo({
      left: clickRatio * maxScroll,
      behavior: "smooth",
    });

    resumeTimeoutRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 3500);
  };

  // Step scroll buttons
  const scrollStep = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    setIsPaused(true);
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);

    const cardWidth = 320;
    el.scrollBy({
      left: direction === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });

    resumeTimeoutRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 3500);
  };

  // Mouse drag-to-scroll support for desktop
  const handleMouseDown = (e: React.MouseEvent) => {
    const el = scrollRef.current;
    if (!el) return;
    setIsDragging(true);
    setIsPaused(true);
    setStartX(e.pageX - el.offsetLeft);
    setInitialScrollLeft(el.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const el = scrollRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX) * 1.5;
    el.scrollLeft = initialScrollLeft - walk;
    updateScrollProgress();
  };

  const handleMouseUpOrLeave = () => {
    if (isDragging) {
      setIsDragging(false);
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = setTimeout(() => {
        setIsPaused(false);
      }, 2500);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#0c0c0c] py-20 sm:py-28 md:py-36 text-white">
      {/* Top Paper Tear Transition */}
      <TornEdgeTop />

      {/* Bottom Paper Tear Transition */}
      <TornEdgeBottom />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
              />
              <p className="text-xs font-black uppercase tracking-[0.25em] text-primary">
                MEET THE ATHLETES
              </p>
            </div>
            <h2 className="mt-2.5 font-display text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white">
              TRENDING ATHLETES
            </h2>
          </div>

          {/* Action Button & Carousel Controls */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Link
              href="/athletes"
              className="subscribe-cut inline-flex h-10 sm:h-11 items-center gap-1.5 sm:gap-2 border border-white/20 bg-white/5 px-3.5 sm:px-5 text-[11px] sm:text-xs font-black uppercase tracking-wider text-white backdrop-blur-xs transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
            >
              View all athletes <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>

            {/* Previous / Next Arrows */}
            <div className="hidden sm:flex items-center gap-1.5 pl-2">
              <button
                onClick={() => scrollStep("left")}
                aria-label="Previous athletes"
                className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-primary hover:bg-primary hover:text-white cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => scrollStep("right")}
                aria-label="Next athletes"
                className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-primary hover:bg-primary hover:text-white cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontally Scrollable Cards Container with Smooth Auto-Scroll */}
        <div
          ref={scrollRef}
          onScroll={updateScrollProgress}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            if (!isDragging) setIsPaused(false);
          }}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => {
            if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
            resumeTimeoutRef.current = setTimeout(() => {
              setIsPaused(false);
            }, 3000);
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          className={`flex gap-4 sm:gap-6 overflow-x-auto pb-4 pt-2 no-scrollbar cursor-grab active:cursor-grabbing select-none ${isDragging ? "scroll-auto" : "scroll-smooth"
            }`}
        >
          {duplicatedAthletes.map((athlete, index) => {
            const nameParts = athlete.name.split(" ");
            const firstName = nameParts[0] || athlete.name;
            const lastName = nameParts.slice(1).join(" ") || "";
            const flagCode = ATHLETE_FLAGS[athlete.slug] || "MU";

            return (
              <Link
                key={`${athlete.slug}-${index}`}
                href={`/athletes/${athlete.slug}`}
                draggable={false}
                className="group relative flex flex-col justify-between overflow-hidden bg-[#121212] border border-white/10 shadow-lg transition-all duration-300 hover:border-primary/60 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.8)] w-[245px] xs:w-[270px] sm:w-[290px] md:w-[310px] shrink-0"
              >
                {/* Upper Photo Area with Ghost Background Name */}
                <div className="relative h-[290px] xs:h-[320px] sm:h-[350px] overflow-hidden bg-gradient-to-b from-[#181818] to-[#0f0f0f]">
                  {/* Faint Oversized Ghost Typography in Background */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-3 flex flex-col items-center justify-start overflow-hidden text-center select-none"
                  >
                    <span className="font-display text-6xl sm:text-7xl font-black uppercase leading-[0.78] tracking-tighter text-white/[0.06] transition-transform duration-500 ease-out group-hover:scale-105 whitespace-nowrap">
                      {firstName}
                    </span>
                    {lastName && (
                      <span className="font-display text-6xl sm:text-7xl font-black uppercase leading-[0.78] tracking-tighter text-white/[0.06] transition-transform duration-500 ease-out group-hover:scale-105 whitespace-nowrap">
                        {lastName}
                      </span>
                    )}
                  </div>

                  {/* Circular Country Flag on Top Right */}
                  <span
                    className="absolute right-3.5 top-3.5 z-20 flex h-5 w-5 sm:h-5.5 sm:w-5.5 items-center justify-center rounded-full overflow-hidden border border-white/30 shadow-xs"
                    title={flagCode}
                  >
                    <CountryFlag code={flagCode} />
                  </span>

                  {/* Fighter Cutout Photo */}
                  <img
                    src={athlete.image}
                    alt={athlete.name}
                    loading="lazy"
                    draggable={false}
                    className="absolute inset-x-0 bottom-0 mx-auto h-[90%] sm:h-[94%] w-auto max-w-none object-contain object-bottom pointer-events-none transition-transform duration-500 ease-out group-hover:scale-106"
                  />
                </div>

                {/* Angled Inverted V-Cut Chevron Name Box */}
                <div
                  className="relative z-10 -mt-5 bg-[#0a0a0a] px-4 pb-5 pt-8 text-center transition-colors duration-300 group-hover:bg-black"
                  style={{
                    clipPath: "polygon(0 16px, 50% 0, 100% 16px, 100% 100%, 0 100%)",
                  }}
                >
                  <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-white transition-colors duration-200 group-hover:text-primary">
                    {athlete.name}
                  </h3>
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white/55">
                    &ldquo;{athlete.nickname}&rdquo;
                  </p>
                </div>

                {/* Bottom Card Strip: Division on Left, Record on Right */}
                <div className="flex items-center justify-between border-t border-white/10 bg-[#0a0a0a] px-4 py-3 text-[10px] font-black uppercase tracking-wider text-white/50">
                  <span className="truncate">{athlete.weight}</span>
                  <span className="shrink-0 text-white/70">
                    {athlete.record.w}-{athlete.record.l}-{athlete.record.d} [W-L-D]
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom Horizontal Scroll Progress Bar */}
        <div className="mt-6 sm:mt-8 flex items-center justify-between gap-4">
          <div
            ref={railRef}
            onClick={handleRailClick}
            className="group relative h-1.5 flex-1 cursor-pointer overflow-hidden rounded-full bg-white/10 hover:bg-white/15 transition-colors"
            role="progressbar"
            aria-label="Athletes carousel scroll progress"
            aria-valuenow={Math.round(scrollProgress)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            {/* Active Red Progress Indicator */}
            <div
              className="absolute top-0 h-full rounded-full bg-primary transition-all duration-75 shadow-[0_0_12px_rgba(239,68,68,0.7)]"
              style={{
                width: `${thumbWidthPct}%`,
                left: `${scrollProgress}%`,
              }}
            />
          </div>

          {/* Mobile Step Buttons */}
          <div className="flex sm:hidden items-center gap-1">
            <button
              onClick={() => scrollStep("left")}
              aria-label="Previous athletes"
              className="flex h-8 w-8 items-center justify-center border border-white/15 bg-white/5 text-white/80"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => scrollStep("right")}
              aria-label="Next athletes"
              className="flex h-8 w-8 items-center justify-center border border-white/15 bg-white/5 text-white/80"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
