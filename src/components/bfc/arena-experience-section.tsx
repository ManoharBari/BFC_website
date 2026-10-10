"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/bfc/site";

function TornEdgeTop() {
  return (
    <div className="pointer-events-none absolute left-0 right-0 top-0 z-20 overflow-hidden leading-none select-none">
      <svg
        viewBox="0 0 1440 48"
        fill="currentColor"
        preserveAspectRatio="none"
        className="h-6 w-full text-background sm:h-10"
        aria-hidden="true"
      >
        <path d="M0,0 L1440,0 L1440,24 Q1410,6 1380,26 T1320,16 T1260,30 T1200,10 T1140,26 T1080,14 T1020,32 T960,12 T900,28 T840,14 T780,30 T720,12 T660,26 T600,14 T540,32 T480,16 T420,28 T360,10 T300,28 T240,14 T180,32 T120,12 T60,26 L0,16 Z" />
      </svg>
    </div>
  );
}

function TornEdgeBottom() {
  return (
    <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 overflow-hidden leading-none select-none">
      <svg
        viewBox="0 0 1440 48"
        fill="currentColor"
        preserveAspectRatio="none"
        className="h-6 w-full text-surface-deep sm:h-10"
        aria-hidden="true"
      >
        <path d="M0,48 L1440,48 L1440,24 Q1410,42 1380,22 T1320,32 T1260,18 T1200,38 T1140,22 T1080,34 T1020,16 T960,36 T900,20 T840,34 T780,18 T720,36 T660,22 T600,34 T540,16 T480,32 T420,20 T360,38 T300,20 T240,34 T180,16 T120,36 T60,22 L0,32 Z" />
      </svg>
    </div>
  );
}

export function ArenaExperienceSection() {
  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-24 md:py-32">
      {/* Torn Paper Top & Bottom Transitions */}
      <TornEdgeTop />
      <TornEdgeBottom />

      {/* Background Image: View looking through the cage mesh */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/bfc-cage-arena.jpg"
          alt="BFC MMA octagon cage and arena canvas"
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-45 sm:opacity-50"
        />
        {/* Cinematic dark overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/85" />
        <div className="absolute inset-0 bg-radial-[at_50%_40%] from-transparent via-black/40 to-black/90" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Content Column */}
            <div className="lg:col-span-7">
              {/* Category Tag */}
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
                />
                <p className="text-xs font-black uppercase tracking-[0.25em] text-primary">
                  BE PART OF IT
                </p>
              </div>

              {/* Main Headline */}
              <h2 className="mt-3.5 font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black uppercase leading-[0.88] tracking-tight text-white">
                JOIN THE BFC ARENA
                <br />
                AND SUPPORT YOUR
                <br />
                FAVORITE MMA
                <br />
                FIGHTERS
              </h2>

              {/* Description paragraphs */}
              <div className="mt-8 sm:mt-10 max-w-xl space-y-4 text-xs sm:text-sm leading-relaxed text-foreground/80 font-sans">
                <p>
                  BFC unites passionate fans with rising MMA talent, delivering intense matchups,
                  unforgettable moments, and the raw energy only real combat can provide.
                </p>
                <p>
                  From explosive knockouts to tactical ground battles, every BFC event brings
                  authentic competition and a chance to witness the next MMA superstar emerge.
                </p>
              </div>
            </div>

            {/* Right Column: Solid Red Fight Experience Card */}
            <div className="flex justify-start lg:col-span-5 lg:justify-end">
              <div className="w-full max-w-md bg-primary p-6 sm:p-8 md:p-9 shadow-2xl shadow-primary/30 transition-all duration-300 hover:shadow-primary/40 hover:-translate-y-1">
                <h3 className="font-display text-2xl sm:text-3xl md:text-[2rem] font-black uppercase leading-[0.92] tracking-wide text-primary-foreground">
                  STEP INSIDE THE BFC FIGHT
                  <br />
                  EXPERIENCE
                </h3>

                <div className="my-5 sm:my-6 border-t border-primary-foreground/25" />

                {/* Two Cut-Corner Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  {/* Black Get Tickets Button */}
                  <Link
                    href="/events/bfc-2026"
                    className="subscribe-cut relative flex flex-1 items-center justify-center bg-black px-5 py-3.5 text-center font-display text-xs sm:text-sm font-black uppercase tracking-wider text-white transition-all duration-300 hover:bg-neutral-900 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>GET TICKETS</span>
                    {/* Small bottom-right triangle marker */}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 right-1 h-0 w-0 border-b-[5px] border-b-white border-l-[5px] border-l-transparent"
                    />
                  </Link>

                  {/* Red / White-Border Meet Fighters Button */}
                  <Link
                    href="/athletes"
                    className="subscribe-cut relative flex flex-1 items-center justify-center border border-white bg-primary px-5 py-3.5 text-center font-display text-xs sm:text-sm font-black uppercase tracking-wider text-white transition-all duration-300 hover:bg-white hover:text-primary hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>MEET THE FIGHTERS</span>
                    {/* Small bottom-right triangle marker */}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 right-1 h-0 w-0 border-b-[5px] border-b-white border-l-[5px] border-l-transparent"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
