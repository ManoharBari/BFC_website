import React from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, ShieldCheck, Ticket, Trophy } from "lucide-react";

interface QuickFactsProps {
  className?: string;
  eventName?: string;
  date?: string;
  doors?: string;
  venue?: string;
  disciplines?: string;
  sanctioning?: string;
  ticketLink?: string;
  ticketTiers?: string;
}

export function QuickFacts({
  className = "",
  eventName = "Battle For Champions 2026 (BFC 2026)",
  date = "Saturday, 27 June 2026",
  doors = "Doors open 17:00 · First bout 18:30 (MUT / UTC+4)",
  venue = "Phoenix Gymnasium, Independence Avenue, Phoenix, Mauritius",
  disciplines = "Mixed Martial Arts (MMA), Muay Thai, Brazilian Jiu-Jitsu (BJJ)",
  sanctioning = "GAMMA Mauritius (Global Association of Mixed Martial Arts) & MBJJF",
  ticketLink = "/pricing",
  ticketTiers = "General Admission (Rs 500) · Grandstand (Rs 1,200) · Ringside VIP (Rs 2,500)",
}: QuickFactsProps) {
  return (
    <section
      aria-labelledby="quick-facts-heading"
      className={`border border-border/70 bg-surface-raised/95 p-5 sm:p-6 shadow-sm ${className}`}
    >
      <div className="flex items-center justify-between border-b border-border/50 pb-3 mb-4">
        <h2
          id="quick-facts-heading"
          className="text-xs font-black uppercase tracking-[0.25em] text-primary flex items-center gap-2"
        >
          <ShieldCheck className="h-4 w-4 text-primary" />
          Quick Event Facts · BFC Mauritius
        </h2>
        <span className="text-[11px] font-mono text-muted-foreground uppercase">Official Sanctioned</span>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 text-xs sm:text-sm">
        <div className="flex flex-col">
          <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Trophy className="h-3.5 w-3.5 text-primary" /> Event Title
          </dt>
          <dd className="font-semibold text-foreground mt-0.5">{eventName}</dd>
        </div>

        <div className="flex flex-col">
          <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5 text-primary" /> Date & Schedule
          </dt>
          <dd className="font-semibold text-foreground mt-0.5">
            <time dateTime="2026-06-27">{date}</time> · {doors}
          </dd>
        </div>

        <div className="flex flex-col">
          <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-primary" /> Arena & Location
          </dt>
          <dd className="font-semibold text-foreground mt-0.5">{venue}</dd>
        </div>

        <div className="flex flex-col">
          <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Combat Disciplines
          </dt>
          <dd className="font-semibold text-foreground mt-0.5">{disciplines}</dd>
        </div>

        <div className="flex flex-col">
          <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Sanctioning Bodies
          </dt>
          <dd className="font-semibold text-foreground mt-0.5">{sanctioning}</dd>
        </div>

        <div className="flex flex-col">
          <dt className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Ticket className="h-3.5 w-3.5 text-primary" /> Ticket Tiers & Access
          </dt>
          <dd className="font-semibold text-foreground mt-0.5 flex flex-wrap items-center gap-2">
            <span>{ticketTiers}</span>
            <Link
              href={ticketLink}
              className="inline-flex items-center gap-1 text-primary hover:underline font-bold text-xs"
            >
              Get tickets <ArrowRight className="h-3 w-3" />
            </Link>
          </dd>
        </div>
      </dl>
    </section>
  );
}

