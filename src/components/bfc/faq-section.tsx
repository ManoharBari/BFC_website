"use client";

import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollReveal } from "@/components/bfc/site";

export const faqList = [
  {
    id: "item-1",
    question: "What is Battle For Champions (BFC)?",
    answer:
      "Battle For Champions (BFC) is Mauritius’ premier combat championship, dedicated to showcasing athletic excellence, sportsmanship, and discipline. Sanctioned under recognized bodies including GAMMA Mauritius and MBJJF, BFC gathers elite martial artists across the Indian Ocean to compete on an international-standard stage.",
  },
  {
    id: "item-2",
    question: "When and where is BFC 2026 taking place?",
    answer:
      "BFC 2026 will be held on Saturday, 27 June 2026 at the Phoenix Gymnasium in Mauritius. Doors open to spectators at 17:00, with the preliminary bouts kicking off at 18:00 and main card bouts commencing at 18:30.",
  },
  {
    id: "item-3",
    question: "How can I purchase tickets and what are the seating tiers?",
    answer:
      "Tickets are available online via our official ticketing partners and at designated box office outlets. Seating categories include Ringside VIP (including fighter walkout proximity and VIP hospitality), Grandstand Reserved, and General Admission. Early booking is advised as ringside seating is strictly limited.",
  },
  {
    id: "item-4",
    question: "Which combat sports disciplines are featured?",
    answer:
      "BFC showcases three primary combat disciplines: Mixed Martial Arts (MMA under unified global rules), Brazilian Jiu-Jitsu (Gi & No-Gi Super Fights under IBJJF guidelines), and Muay Thai. Divisions span from Strawweight to Heavyweight, as well as Black Belt Absolute brackets.",
  },
  {
    id: "item-5",
    question: "How can athletes and fight teams register to compete?",
    answer:
      "Athletes must be affiliated with an accredited martial arts academy or national team and clear standard medical criteria. Coaches and gym representatives can submit fighter records and credentials through the BFC Athlete Registration portal or contact the matchmaking committee directly.",
  },
  {
    id: "item-6",
    question: "Where can fans stream live fights and watch replays?",
    answer:
      "Live streams are broadcast via official BFC digital broadcast partners. Full bout replays, fighter interviews, and official highlight reels are available on the BFC website Media hub and on our official YouTube and social channels.",
  },
];

function PaintSplatterTopRight() {
  return (
    <svg
      viewBox="0 0 260 220"
      aria-hidden="true"
      className="pointer-events-none absolute -right-8 -top-10 sm:-right-12 sm:-top-14 h-44 w-52 sm:h-56 sm:w-64 text-primary fill-current select-none opacity-90 transition-transform duration-700 hover:scale-105"
    >
      {/* Upper textured splash clusters */}
      <path d="M120 18c18-12 45-8 62 4 14 10 28 8 40 2 8-4 18-1 22 7 5 9-1 20-10 24-12 5-18 16-16 29 2 12-4 23-15 27-14 5-22 17-20 32 2 14-8 27-22 28-15 1-26-8-36-19-12-13-28-19-46-16-16 3-30-5-34-21-4-15 4-30 19-35 14-5 22-17 20-32-2-12 5-23 18-27 12-4 22-15 22-29z" />
      {/* Spray droplets */}
      <circle cx="240" cy="18" r="4.5" />
      <circle cx="252" cy="38" r="6" />
      <circle cx="230" cy="88" r="5" />
      <circle cx="218" cy="120" r="3.5" />
      <circle cx="205" cy="16" r="3" />
      <circle cx="170" cy="6" r="5" />
      <circle cx="140" cy="4" r="3.5" />
      <circle cx="248" cy="70" r="3" />
      <circle cx="236" cy="145" r="4" />
      {/* Fine spatter flecks */}
      <circle cx="95" cy="22" r="2.5" />
      <circle cx="110" cy="8" r="3" />
      <circle cx="195" cy="148" r="3" />
      <circle cx="180" cy="165" r="4.5" />
      <circle cx="160" cy="180" r="3.5" />
      <circle cx="225" cy="55" r="2" />
      <circle cx="242" cy="105" r="3" />
    </svg>
  );
}

function PaintSplatterBottomLeft() {
  return (
    <svg
      viewBox="0 0 240 240"
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-10 -left-10 sm:-bottom-14 sm:-left-14 h-48 w-48 sm:h-60 sm:w-60 text-primary fill-current select-none opacity-90 transition-transform duration-700 hover:scale-105"
    >
      {/* Lower textured splash clusters */}
      <path d="M140 190c-16 14-40 12-56 1-14-10-29-10-42-3-8 4-18 1-22-7-5-9 1-20 10-24 12-5 18-16 16-29-2-12 4-23 15-27 14-5 22-17 20-32-2-14 8-27 22-28 15-1 26 8 36 19 12 13 28 19 46 16 16-3 30 5 34 21 4 15-4 30-19 35-14 5-22 17-20 32 2 12-5 23-18 27-12 4-22 15-22 29z" />
      {/* Spray droplets */}
      <circle cx="18" cy="210" r="5" />
      <circle cx="8" cy="185" r="6" />
      <circle cx="25" cy="150" r="4" />
      <circle cx="15" cy="120" r="3" />
      <circle cx="45" cy="225" r="4.5" />
      <circle cx="75" cy="235" r="3.5" />
      <circle cx="105" cy="228" r="5" />
      <circle cx="35" cy="95" r="3.5" />
      <circle cx="58" cy="70" r="2.5" />
      <circle cx="125" cy="235" r="3" />
      <circle cx="150" cy="220" r="4" />
    </svg>
  );
}

export function FAQSection() {
  return (
    <section className="relative overflow-hidden bg-card-light py-16 text-card-light-foreground sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
            {/* Left side: Sparring photo with paint splatter & recap badge */}
            <div className="relative mx-auto w-full max-w-lg lg:col-span-5 lg:max-w-none">
              <div className="relative">
                {/* Paint splatters behind the image */}
                <PaintSplatterTopRight />
                <PaintSplatterBottomLeft />

                {/* Main image container */}
                <div className="group relative z-10 overflow-hidden bg-surface-deep shadow-2xl transition-all duration-500 hover:shadow-[0_25px_50px_rgba(0,0,0,0.45)]">
                  <img
                    src="/assets/bfc-faq.jpg"
                    alt="Two professional fighters sparring in the gym with headgear and red gloves"
                    loading="lazy"
                    width={800}
                    height={600}
                    className="h-72 w-full object-cover sm:h-96 md:h-[430px] transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Subtle vignette */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15" />
                </div>

                {/* Overlapping RED RECAP BADGE */}
                <Link
                  href="/media"
                  className="group/recap absolute -bottom-5 right-2 z-20 flex items-center gap-3.5 bg-primary px-5 py-4 text-primary-foreground shadow-2xl transition-all duration-300 hover:bg-primary-strong hover:scale-105 hover:shadow-[0_12px_30px_rgba(239,68,68,0.55)] sm:-bottom-6 sm:right-0 sm:px-6 sm:py-4.5"
                  aria-label="Recap an unforgettable 2025"
                >
                  {/* Square loop arrow icon */}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 text-white transition-transform duration-500 group-hover/recap:rotate-180"
                  >
                    <path d="M4 14V8a2 2 0 0 1 2-2h12" />
                    <polyline points="15 3 19 6 15 9" />
                    <path d="M20 10v6a2 2 0 0 1-2 2H6" />
                    <polyline points="9 21 5 18 9 15" />
                  </svg>

                  {/* Recap text */}
                  <div className="flex flex-col text-left font-display font-black uppercase leading-[0.9] tracking-wider text-white">
                    <span className="text-[11px] sm:text-xs tracking-widest text-white/90">RECAP AN</span>
                    <span className="text-[11px] sm:text-xs tracking-widest text-white/90">UNFORGETTABLE</span>
                    <span className="mt-0.5 text-base sm:text-xl font-black text-white">2025</span>
                  </div>
                </Link>
              </div>
            </div>

            {/* Right side: Need Help & FAQ Accordion */}
            <div className="lg:col-span-7">
              {/* Category sub-header */}
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
                />
                <p className="text-xs font-black uppercase tracking-[0.25em] text-primary">
                  NEED HELP?
                </p>
              </div>

              {/* Main FAQ Heading */}
              <h2 className="mt-2.5 font-display text-4xl sm:text-5xl md:text-6xl font-black uppercase leading-[0.92] tracking-tight text-card-light-foreground">
                FREQUENTLY ASKED QUESTIONS
              </h2>

              {/* Accordion container */}
              <div className="mt-8 space-y-3.5">
                <Accordion type="single" collapsible defaultValue="item-1" className="w-full space-y-3">
                  {faqList.map((item) => (
                    <AccordionItem
                      key={item.id}
                      value={item.id}
                      className="border border-card-light-foreground/15 bg-white shadow-xs transition-all duration-200 hover:border-primary/50 data-[state=open]:border-primary/70 data-[state=open]:shadow-md"
                    >
                      <AccordionTrigger className="flex w-full items-center justify-between px-5 py-4.5 text-left font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-card-light-foreground transition-colors hover:text-primary hover:no-underline [&[data-state=open]>svg]:rotate-180">
                        <span className="pr-4">{item.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="px-5 pb-5 pt-0 text-sm leading-relaxed text-card-light-foreground/75 font-sans">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
