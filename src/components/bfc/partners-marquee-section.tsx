"use client";

import React from "react";

// Support for native <marquee> tag in React 19 JSX
const MarqueeTag = "marquee" as unknown as React.ElementType;

// High-fidelity combat sports partner insignia badges matching the reference image
function PartnerInsignia({
  name,
  kind,
  dark = false,
}: {
  name: string;
  kind: "knuckles" | "stamp" | "shield" | "fists" | "warrior" | "ghetto";
  dark?: boolean;
}) {
  const fgColor = dark ? "#ffffff" : "#141414";
  const strokeColor = dark ? "#ffffff" : "#141414";

  const renderGraphic = () => {
    switch (kind) {
      case "knuckles":
        return (
          <svg viewBox="0 0 100 80" className="h-10 w-12 sm:h-12 sm:w-14 shrink-0" fill="none">
            {/* Crown on top */}
            <path d="M42 16l4-7 4 7 4-7 4 9H38z" fill={fgColor} />
            {/* Laurel sprigs flanking left & right */}
            <path
              d="M16 26c-3 8-1 18 5 24 M84 26c3 8 1 18-5 24"
              stroke={strokeColor}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Brass knuckle 4-finger holes */}
            <rect x="22" y="24" width="56" height="24" rx="7" stroke={strokeColor} strokeWidth="2.2" />
            <circle cx="32" cy="36" r="5.5" stroke={strokeColor} strokeWidth="2" />
            <circle cx="44" cy="36" r="5.5" stroke={strokeColor} strokeWidth="2" />
            <circle cx="56" cy="36" r="5.5" stroke={strokeColor} strokeWidth="2" />
            <circle cx="68" cy="36" r="5.5" stroke={strokeColor} strokeWidth="2" />
            {/* Base block */}
            <path d="M30 48h40v8c0 3-3 5-6 5H36c-3 0-6-2-6-5v-8z" stroke={strokeColor} strokeWidth="2" fill="none" />
          </svg>
        );

      case "stamp":
        return (
          <svg viewBox="0 0 90 80" className="h-10 w-11 sm:h-12 sm:w-13 shrink-0" fill="none">
            {/* Outer radiant gear/sunburst teeth */}
            <circle cx="45" cy="38" r="32" stroke={strokeColor} strokeWidth="2" strokeDasharray="3 3" />
            <circle cx="45" cy="38" r="26" stroke={strokeColor} strokeWidth="2" />
            <circle cx="45" cy="38" r="22" stroke={strokeColor} strokeWidth="1" strokeDasharray="2 2" />
            {/* Central punching fist */}
            <path
              d="M37 32h16v12c0 3-2 5-5 5h-6c-3 0-5-2-5-5V32z"
              fill={fgColor}
            />
            <rect x="35" y="28" width="20" height="5" rx="2" stroke={strokeColor} strokeWidth="1.5" fill="none" />
          </svg>
        );

      case "shield":
        return (
          <svg viewBox="0 0 90 85" className="h-10 w-11 sm:h-12 sm:w-13 shrink-0" fill="none">
            {/* Shield crest contour */}
            <path
              d="M45 8 L68 18 V44 C68 62 45 74 45 74 C45 74 22 62 22 44 V18 Z"
              stroke={strokeColor}
              strokeWidth="2.4"
            />
            <path
              d="M45 13 L63 21 V42 C63 56 45 66 45 66 C45 66 27 56 27 42 V21 Z"
              stroke={strokeColor}
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            {/* Crown on shield header */}
            <path d="M37 26l4-4 4 4 4-4 4 5H37z" fill={fgColor} />
            {/* Central fighting fist */}
            <path
              d="M39 36h12v12c0 3-2 5-6 5s-6-2-6-5V36z"
              fill={fgColor}
            />
          </svg>
        );

      case "fists":
        return (
          <svg viewBox="0 0 90 80" className="h-10 w-11 sm:h-12 sm:w-13 shrink-0" fill="none">
            {/* Circular seal with stars */}
            <circle cx="45" cy="38" r="30" stroke={strokeColor} strokeWidth="2.2" />
            <circle cx="45" cy="38" r="25" stroke={strokeColor} strokeWidth="1" strokeDasharray="2 2" />
            {/* Two gloves facing off in center */}
            <path
              d="M36 32c-3-3-7-2-9 1-2 2-2 6 0 9l7 6 4-3-2-13z M54 32c3-3 7-2 9 1 2 2 2 6 0 9l-7 6-4-3 2-13z"
              fill={fgColor}
            />
            {/* Impact starburst in center */}
            <path d="M45 32l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill={fgColor} />
          </svg>
        );

      case "warrior":
        return (
          <svg viewBox="0 0 95 80" className="h-10 w-12 sm:h-12 sm:w-14 shrink-0" fill="none">
            {/* Industrial combat frame */}
            <rect x="20" y="14" width="55" height="48" rx="4" stroke={strokeColor} strokeWidth="2.2" />
            <line x1="20" y1="24" x2="75" y2="24" stroke={strokeColor} strokeWidth="1.5" />
            <line x1="20" y1="52" x2="75" y2="52" stroke={strokeColor} strokeWidth="1.5" />
            {/* Clenched fist punching through */}
            <path
              d="M40 28h15v16c0 3-2 5-5 5h-5c-3 0-5-2-5-5V28z"
              fill={fgColor}
            />
            <circle cx="28" cy="19" r="2" fill={fgColor} />
            <circle cx="67" cy="19" r="2" fill={fgColor} />
          </svg>
        );

      case "ghetto":
      default:
        return (
          <svg viewBox="0 0 95 80" className="h-10 w-12 sm:h-12 sm:w-14 shrink-0" fill="none">
            {/* Arch crown / ribbon */}
            <path d="M22 28c8-6 16-8 25.5-8s17.5 2 25.5 8" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" />
            {/* Clenched fist with wrap */}
            <path
              d="M39 30h17v15c0 3-2 5-6 5s-6-2-6-5V30z"
              stroke={strokeColor}
              strokeWidth="2"
              fill={fgColor}
            />
            {/* Lower ribbon curve */}
            <path d="M24 58 Q47.5 68 71 58" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </svg>
        );
    }
  };

  return (
    <div className="mx-5 sm:mx-7 md:mx-9 inline-flex flex-col items-center justify-center text-center select-none shrink-0 group/badge">
      <div className="transition-transform duration-300 group-hover/badge:scale-110">
        {renderGraphic()}
      </div>
      <span
        className="mt-1 font-display text-[10px] sm:text-[11px] font-black uppercase tracking-wider whitespace-nowrap"
        style={{ color: fgColor }}
      >
        {name}
      </span>
    </div>
  );
}

// BFC Partners list styled to match the vintage fight badges in reference image
const BFC_PARTNERS_ROW_1: Array<{
  name: string;
  kind: "knuckles" | "stamp" | "shield" | "fists" | "warrior" | "ghetto";
}> = [
  { name: "FIGHT", kind: "knuckles" },
  { name: "FIGHT CLUB", kind: "stamp" },
  { name: "FIGHT", kind: "shield" },
  { name: "FIGHTING CLUB", kind: "fists" },
  { name: "FIGHT CLUB", kind: "warrior" },
  { name: "GHETTO FIGHT", kind: "ghetto" },
];

const BFC_PARTNERS_ROW_2: Array<{
  name: string;
  kind: "knuckles" | "stamp" | "shield" | "fists" | "warrior" | "ghetto";
}> = [
  { name: "FIGHT", kind: "knuckles" },
  { name: "FIGHT CLUB", kind: "stamp" },
  { name: "FIGHT", kind: "shield" },
  { name: "FIGHTING CLUB", kind: "fists" },
  { name: "FIGHT CLUB", kind: "warrior" },
  { name: "GHETTO FIGHT", kind: "ghetto" },
];

export function PartnersMarqueeSection() {
  return (
    <section className="relative bg-card-light py-16 sm:py-20 md:py-24 text-card-light-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-14">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
            />
            <p className="text-xs font-black uppercase tracking-[0.25em] text-primary">
              SPONSORS
            </p>
          </div>
          <h2 className="mt-2.5 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight text-card-light-foreground">
            PARTNERS WE PROUD OF
          </h2>
        </div>

        {/* Dual Card Layout Matching Reference Image */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
          {/* ────────────────────────────────────────────────────────── */}
          {/* LEFT CARD (Vibrant Red with Chamfered Top-Right Corner)     */}
          {/* Pattern on Card 1: Staggered micro-perforated combat mesh   */}
          {/* ────────────────────────────────────────────────────────── */}
          <article
            className="partner-cut-left relative flex min-h-[500px] sm:min-h-[560px] md:min-h-[600px] lg:min-h-[640px] flex-col justify-between overflow-hidden text-white shadow-2xl transition-transform duration-300 hover:-translate-y-1"
            style={{
              backgroundColor: "#d3131c",
              backgroundImage: `
                radial-gradient(circle, rgba(0, 0, 0, 0.22) 1.2px, transparent 1.2px),
                radial-gradient(circle, rgba(0, 0, 0, 0.16) 1.2px, transparent 1.2px)
              `,
              backgroundPosition: "0 0, 6px 6px",
              backgroundSize: "12px 12px",
            }}
          >
            {/* Top Text Content */}
            <div className="p-7 sm:p-10 md:p-14 lg:p-16">
              <h3 className="font-display text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[5.75rem] font-black uppercase leading-[0.88] tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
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
                        kind={partner.kind}
                        dark={false}
                      />
                    ))}
                    {/* Second copy for seamless infinite loop */}
                    {BFC_PARTNERS_ROW_1.map((partner, index) => (
                      <PartnerInsignia
                        key={`p1-dup-${index}`}
                        name={partner.name}
                        kind={partner.kind}
                        dark={false}
                      />
                    ))}
                  </div>
                </MarqueeTag>
              </div>

              {/* Bottom solid red band with the same pattern underneath */}
              <div className="h-8 sm:h-12 lg:h-14" />
            </div>
          </article>

          {/* ────────────────────────────────────────────────────────── */}
          {/* RIGHT CARD (Dark Textured with Chamfered Top-Left Corner)  */}
          {/* Pattern on Card 2: Matching staggered micro-perforated mesh*/}
          {/* ────────────────────────────────────────────────────────── */}
          <article
            className="partner-cut-right relative flex min-h-[500px] sm:min-h-[560px] md:min-h-[600px] lg:min-h-[640px] flex-col justify-between overflow-hidden text-white shadow-2xl transition-transform duration-300 hover:-translate-y-1"
            style={{
              backgroundColor: "#111111",
              backgroundImage: `
                radial-gradient(circle, rgba(255, 255, 255, 0.14) 1.2px, transparent 1.2px),
                radial-gradient(circle, rgba(255, 255, 255, 0.08) 1.2px, transparent 1.2px)
              `,
              backgroundPosition: "0 0, 6px 6px",
              backgroundSize: "12px 12px",
            }}
          >
            {/* Top Area: Offset spacing + Dark Contrast Horizontal Banner */}
            <div>
              <div className="h-5 sm:h-7 lg:h-8" />
              <div className="bg-[#202020]/95 py-3.5 sm:py-5 border-y border-white/10 backdrop-blur-xs shadow-inner">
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
                        kind={partner.kind}
                        dark={true}
                      />
                    ))}
                    {/* Second copy for seamless infinite loop */}
                    {BFC_PARTNERS_ROW_2.map((partner, index) => (
                      <PartnerInsignia
                        key={`p2-dup-${index}`}
                        name={partner.name}
                        kind={partner.kind}
                        dark={true}
                      />
                    ))}
                  </div>
                </MarqueeTag>
              </div>
            </div>

            {/* Middle & Bottom Text Content */}
            <div className="flex flex-1 flex-col justify-center p-7 sm:p-10 md:p-14 lg:p-16">
              <h3 className="font-display text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[5.75rem] font-black uppercase leading-[0.88] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
                IN ALLIANCE
                <br />
                WITH TOP-TIER
                <br />
                MMA FORCES
              </h3>
              <p className="mt-5 sm:mt-7 max-w-md text-xs sm:text-sm md:text-base leading-relaxed text-zinc-300 font-sans">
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
