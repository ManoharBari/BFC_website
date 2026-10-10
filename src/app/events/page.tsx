import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { BoutPhotoArea, PageHero, Section, darkBtnCls } from "@/components/bfc/site";
import { bouts, event } from "@/lib/bfc-data";

export const metadata: Metadata = {
  title: "Events",
  description:
    "All Battle For Champions events — BFC 2026 on 27 June 2026 at Phoenix Gymnasium, Mauritius.",
  openGraph: {
    title: "Events | Battle For Champions",
    description:
      "All Battle For Champions events — BFC 2026 on 27 June 2026 at Phoenix Gymnasium, Mauritius.",
  },
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        label="BFC events"
        title="Events"
        sub="Every edition of Battle For Champions — fight cards, results, athletes and highlights."
      />
      <Section>
        <article className="grid overflow-hidden bg-card-light text-card-light-foreground shadow-fight lg:grid-cols-2">
          <BoutPhotoArea bout={bouts[0]!} tall />
          <div className="flex flex-col justify-center px-5 py-8 sm:px-8 sm:py-10 md:px-14">
            <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.25em] sm:tracking-[0.3em] text-primary">{event.name}</p>
            <h2 className="mt-2.5 sm:mt-3 text-3xl sm:text-5xl md:text-6xl leading-[.9] break-words">{event.title}</h2>
            <p className="mt-5 sm:mt-6 flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm font-bold uppercase">
              <CalendarDays className="h-4 w-4 text-primary" /> {event.date}
            </p>
            <p className="mt-2 flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm font-bold uppercase">
              <MapPin className="h-4 w-4 text-primary" /> {event.venue}
            </p>
            <Link href="/events/bfc-2026" className={`${darkBtnCls} mt-6 sm:mt-8 self-start`}>
              View event <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>
      </Section>
    </>
  );
}
