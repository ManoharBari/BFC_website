"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Support for native <marquee> tag in React 19 JSX
const MarqueeTag = "marquee" as unknown as React.ElementType;

// High-fidelity combat sports partner insignia badges tailored for BFC
function PartnerInsignia({
  name,
  subtitle,
  kind,
  dark = false,
}: {
  name: string;
  subtitle?: string;
  kind: "fists" | "knuckles" | "shield" | "gladiator" | "warrior" | "octagon" | "gear" | "crown";
  dark?: boolean;
}) {
  const fgColor = dark ? "#ffffff" : "#121212";
  const mutedColor = dark ? "rgba(255,255,255,0.75)" : "rgba(18,18,18,0.75)";

  const renderGraphic = () => {
    switch (kind) {
      case "fists":
        return (
          <svg viewBox="0 0 100 100" className="h-10 w-10 sm:h-12 sm:w-12 shrink-0" fill="none">
            {/* Outer circular stamp with dashed ring */}
            <circle cx="50" cy="50" r="46" stroke={fgColor} strokeWidth="2.5" />
            <circle cx="50" cy="50" r="41" stroke={fgColor} strokeWidth="1" strokeDasharray="3 3" />
            {/* Two facing boxing/MMA gloves */}
            <path
              d="M38 42c-4-4-9-3-12 0-3 3-3 8 0 12l9 8 5-4-2-16z M62 42c4-4 9-3 12 0 3 3 3 8 0 12l-9 8-5-4 2-16z"
              fill={fgColor}
            />
            {/* Impact spark in center */}
            <path d="M50 38l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill={fgColor} />
            {/* Small stars */}
            <circle cx="50" cy="22" r="2.5" fill={fgColor} />
            <circle cx="50" cy="78" r="2.5" fill={fgColor} />
          </svg>
        );

      case "knuckles":
        return (
          <svg viewBox="0 0 110 90" className="h-10 w-12 sm:h-12 sm:w-14 shrink-0" fill="none">
            {/* Crown on top */}
            <path d="M43 22l6-9 6 9 6-9 4 12H35z" fill={fgColor} />
            {/* Brass knuckle 4-finger holes */}
            <rect x="20" y="32" width="70" height="28" rx="8" stroke={fgColor} strokeWidth="2.5" />
            <circle cx="34" cy="46" r="7" stroke={fgColor} strokeWidth="2.5" />
            <circle cx="48" cy="46" r="7" stroke={fgColor} strokeWidth="2.5" />
            <circle cx="62" cy="46" r="7" stroke={fgColor} strokeWidth="2.5" />
            <circle cx="76" cy="46" r="7" stroke={fgColor} strokeWidth="2.5" />
            {/* Laurel sprigs flanking */}
            <path
              d="M14 36c-2 8 0 18 6 24 M96 36c2 8 0 18-6 24"
              stroke={fgColor}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        );

      case "shield":
        return (
          <svg viewBox="0 0 100 100" className="h-10 w-10 sm:h-12 sm:w-12 shrink-0" fill="none">
            {/* Shield contour */}
            <path
              d="M50 12 L78 22 V50 C78 70 50 86 50 86 C50 86 22 70 22 50 V22 Z"
              stroke={fgColor}
              strokeWidth="2.5"
            />
            {/* Crown & inner fist */}
            <path d="M42 32l4-5 4 4 4-4 4 5H42z" fill={fgColor} />
            <path
              d="M44 44h12v14c0 3-2 5-6 5s-6-2-6-5V44z"
              stroke={fgColor}
              strokeWidth="2"
            />
            <line x1="48" y1="44" x2="48" y2="52" stroke={fgColor} strokeWidth="1.5" />
            <line x1="52" y1="44" x2="52" y2="52" stroke={fgColor} strokeWidth="1.5" />
          </svg>
        );

      case "warrior":
        return (
          <svg viewBox="0 0 110 100" className="h-10 w-12 sm:h-12 sm:w-14 shrink-0" fill="none">
            {/* Lightning bolts */}
            <path d="M22 36l8 12-6 2 10 14" stroke={fgColor} strokeWidth="2" strokeLinejoin="round" />
            <path d="M88 36l-8 12 6 2-10 14" stroke={fgColor} strokeWidth="2" strokeLinejoin="round" />
            {/* Clenched fist punching upward */}
            <path
              d="M45 28h20v24c0 5-4 9-10 9s-10-4-10-9V28z"
              fill={fgColor}
            />
            <rect x="42" y="24" width="26" height="8" rx="3" stroke={fgColor} strokeWidth="2" fill="none" />
            {/* Curved lower ribbon */}
            <path d="M28 74 Q55 86 82 74" stroke={fgColor} strokeWidth="2.5" fill="none" />
          </svg>
        );

      case "octagon":
        return (
          <svg viewBox="0 0 100 100" className="h-10 w-10 sm:h-12 sm:w-12 shrink-0" fill="none">
            {/* MMA Octagon frame */}
            <polygon
              points="30,14 70,14 86,30 86,70 70,86 30,86 14,70 14,30"
              stroke={fgColor}
              strokeWidth="2.5"
            />
            <polygon
              points="33,20 67,20 80,33 80,67 67,80 33,80 20,67 20,33"
              stroke={fgColor}
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            {/* Crossed swords */}
            <line x1="34" y1="34" x2="66" y2="66" stroke={fgColor} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="66" y1="34" x2="34" y2="66" stroke={fgColor} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="50" cy="50" r="5" fill={fgColor} />
          </svg>
        );

      case "gear":
        return (
          <svg viewBox="0 0 100 100" className="h-10 w-10 sm:h-12 sm:w-12 shrink-0" fill="none">
            {/* Sunburst radiant rays */}
            <circle cx="50" cy="50" r="42" stroke={fgColor} strokeWidth="2" />
            <path
              d="M50 14v6 M50 80v6 M14 50h6 M80 50h6 M25 25l4 4 M71 71l4 4 M25 75l4-4 M71 29l4-4"
              stroke={fgColor}
              strokeWidth="2"
            />
            {/* Central stamped clenched fist */}
            <circle cx="50" cy="50" r="24" stroke={fgColor} strokeWidth="2" />
            <path d="M42 42h16v16H42z" fill={fgColor} />
          </svg>
        );

      case "crown":
      default:
        return (
          <svg viewBox="0 0 100 100" className="h-10 w-10 sm:h-12 sm:w-12 shrink-0" fill="none">
            <polygon
              points="20,70 20,40 35,55 50,30 65,55 80,40 80,70"
              stroke={fgColor}
              strokeWidth="2.5"
              fill="none"
            />
            <line x1="20" y1="72" x2="80" y2="72" stroke={fgColor} strokeWidth="3" />
            <circle cx="20" cy="36" r="3" fill={fgColor} />
            <circle cx="50" cy="26" r="3" fill={fgColor} />
            <circle cx="80" cy="36" r="3" fill={fgColor} />
          </svg>
        );
    }
  };

  return (
    <div className="mx-4 sm:mx-6 md:mx-8 lg:mx-10 inline-flex flex-col items-center justify-center text-center select-none shrink-0 group/badge">
      <div className="transition-transform duration-300 group-hover/badge:scale-110">
        {renderGraphic()}
      </div>
      <span
        className="mt-1 font-display text-xs sm:text-sm font-black uppercase tracking-wider whitespace-nowrap"
        style={{ color: fgColor }}
      >
        {name}
      </span>
      {subtitle && (
        <span
          className="text-[9px] font-bold uppercase tracking-widest -mt-0.5 whitespace-nowrap"
          style={{ color: mutedColor }}
        >
          {subtitle}
        </span>
      )}
    </div>
  );
}

// BFC Partners list styled to match the vintage fight badges in reference image
const BFC_PARTNERS_ROW_1: Array<{
  name: string;
  subtitle?: string;
  kind: "fists" | "knuckles" | "shield" | "gladiator" | "warrior" | "octagon" | "gear" | "crown";
}> = [
  { name: "MBJJF FEDERATION", subtitle: "SANCTIONING BODY", kind: "fists" },
  { name: "GAMMA GLOBAL", subtitle: "MMA ADVISORY", kind: "octagon" },
  { name: "IRON FIST GYM", subtitle: "FIGHT CLUB", kind: "warrior" },
  { name: "TITAN ACADEMY", subtitle: "PERFORMANCE CAMP", kind: "knuckles" },
  { name: "CHAMPIONS CLUB", subtitle: "APPAREL & GEAR", kind: "shield" },
  { name: "WARRIOR'S DEN", subtitle: "COMBAT SPORTS", kind: "gear" },
  { name: "FIGHT TV", subtitle: "BROADCAST", kind: "crown" },
  { name: "BEYOND FITNESS", subtitle: "ARENA PARTNER", kind: "fists" },
];

const BFC_PARTNERS_ROW_2: Array<{
  name: string;
  subtitle?: string;
  kind: "fists" | "knuckles" | "shield" | "gladiator" | "warrior" | "octagon" | "gear" | "crown";
}> = [
  { name: "FIGHT CLUB BFC", subtitle: "OFFICIAL ROSTER", kind: "fists" },
  { name: "MIXED MARTIAL ARTS", subtitle: "CHAMPIONSHIP", kind: "knuckles" },
  { name: "GHETTO WARRIORS", subtitle: "FIGHTING CLUB", kind: "warrior" },
  { name: "KNUCKLE FORCE", subtitle: "STRIKING ACADEMY", kind: "knuckles" },
  { name: "ISLAND PRESS", subtitle: "MEDIA NETWORK", kind: "shield" },
  { name: "APEX NUTRITION", subtitle: "OFFICIAL FUEL", kind: "gear" },
  { name: "KINGBROS", subtitle: "FIGHT WEAR", kind: "crown" },
  { name: "BFC CAGE ALLIANCE", subtitle: "GLOBAL FORCE", kind: "octagon" },
];

export function PartnersMarqueeSection() {
  return (
    <section className="relative bg-card-light py-16 sm:py-20 md:py-24 text-card-light-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
              />
              <p className="text-xs font-black uppercase tracking-[0.25em] text-primary">
                OUR PARTNERS
              </p>
            </div>
            <h2 className="mt-2.5 font-display text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-card-light-foreground">
              PARTNERS WE&apos;RE PROUD OF
            </h2>
          </div>

          <Button
            asChild
            variant="fightOutline"
            size="fight"
            className="self-start border-card-light-foreground/70 text-card-light-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <Link href="/partners">
              All partners <ArrowRight />
            </Link>
          </Button>
        </div>

        {/* Dual Card Layout from Reference Image */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {/* ────────────────────────────────────────────────────────── */}
          {/* LEFT CARD (Vibrant Red with Chamfered Top-Right Corner)     */}
          {/* ────────────────────────────────────────────────────────── */}
          <article
            className="partner-cut-left relative flex min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] flex-col justify-between overflow-hidden bg-primary text-white shadow-2xl transition-transform duration-300 hover:-translate-y-1"
          >
            {/* Top Text Content */}
            <div className="p-6 sm:p-10 md:p-14 lg:p-16">
              <h3 className="font-display text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black uppercase leading-[0.88] tracking-tight text-white">
                TRUSTED BY
                <br />
                CHAMPIONS OF
                <br />
                THE FIGHT
                <br />
                GAME
              </h3>
            </div>

            {/* Bottom Marquee Area: Crisp White Horizontal Banner */}
            <div className="relative mt-auto">
              <div className="bg-white py-3.5 sm:py-5 shadow-inner">
                {/* Marquee tag with infinite animation */}
                <MarqueeTag
                  behavior="scroll"
                  direction="left"
                  scrollamount="6"
                  className="marquee-tag scrolling-animation: infinite flex w-full overflow-hidden"
                  style={{
                    animation: "marquee-slide-left 25s linear infinite",
                  }}
                >
                  <div className="marquee-content flex items-center shrink-0">
                    {/* First copy */}
                    {BFC_PARTNERS_ROW_1.map((partner, index) => (
                      <PartnerInsignia
                        key={`p1-${index}`}
                        name={partner.name}
                        subtitle={partner.subtitle}
                        kind={partner.kind}
                        dark={false}
                      />
                    ))}
                    {/* Second copy for seamless infinite loop */}
                    {BFC_PARTNERS_ROW_1.map((partner, index) => (
                      <PartnerInsignia
                        key={`p1-dup-${index}`}
                        name={partner.name}
                        subtitle={partner.subtitle}
                        kind={partner.kind}
                        dark={false}
                      />
                    ))}
                  </div>
                </MarqueeTag>
              </div>

              {/* Bottom solid red band */}
              <div className="h-8 sm:h-12 lg:h-14 bg-primary" />
            </div>
          </article>

          {/* ────────────────────────────────────────────────────────── */}
          {/* RIGHT CARD (Dark Textured with Chamfered Top-Left Corner)  */}
          {/* ────────────────────────────────────────────────────────── */}
          <article
            className="partner-cut-right relative flex min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] flex-col justify-between overflow-hidden bg-[#101010] text-white shadow-2xl transition-transform duration-300 hover:-translate-y-1"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(255, 255, 255, 0.08) 1.2px, transparent 1.2px)",
              backgroundSize: "18px 18px",
            }}
          >
            {/* Top Marquee Area: Dark Contrast Horizontal Banner */}
            <div className="bg-[#1c1c1c]/95 py-3.5 sm:py-5 border-b border-white/10 backdrop-blur-xs">
              <MarqueeTag
                behavior="scroll"
                direction="left"
                scrollamount="6"
                className="marquee-tag scrolling-animation: infinite flex w-full overflow-hidden"
                style={{
                  animation: "marquee-slide-left 25s linear infinite",
                }}
              >
                <div className="marquee-content flex items-center shrink-0">
                  {/* First copy */}
                  {BFC_PARTNERS_ROW_2.map((partner, index) => (
                    <PartnerInsignia
                      key={`p2-${index}`}
                      name={partner.name}
                      subtitle={partner.subtitle}
                      kind={partner.kind}
                      dark={true}
                    />
                  ))}
                  {/* Second copy for seamless infinite loop */}
                  {BFC_PARTNERS_ROW_2.map((partner, index) => (
                    <PartnerInsignia
                      key={`p2-dup-${index}`}
                      name={partner.name}
                      subtitle={partner.subtitle}
                      kind={partner.kind}
                      dark={true}
                    />
                  ))}
                </div>
              </MarqueeTag>
            </div>

            {/* Middle & Bottom Text Content */}
            <div className="flex flex-1 flex-col justify-center p-6 sm:p-10 md:p-14 lg:p-16">
              <h3 className="font-display text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black uppercase leading-[0.88] tracking-tight text-white">
                IN ALLIANCE
                <br />
                WITH TOP-TIER
                <br />
                MMA FORCES
              </h3>
              <p className="mt-4 sm:mt-6 md:mt-8 max-w-md text-xs sm:text-sm md:text-base leading-relaxed text-white/70">
                Supported by influential MMA brands, fight academies, and industry veterans shaping
                the next generation of combat sports.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

