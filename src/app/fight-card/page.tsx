import type { Metadata } from "next";
import { BoutCard, PageHero, Section } from "@/components/bfc/site";
import { bouts, event, segments } from "@/lib/bfc-data";

export const metadata: Metadata = {
  title: "Fight Card",
  description:
    "The official BFC 2026 fight card — main event, co-main event, featured bouts, preliminary bouts and BJJ super fight.",
  openGraph: {
    title: "Fight Card | Battle For Champions",
    description:
      "The official BFC 2026 fight card — main event, co-main event, featured bouts, preliminary bouts and BJJ super fight.",
  },
};

export default function FightCardPage() {
  return (
    <>
      <PageHero
        label={`${event.name} · ${event.date}`}
        title={
          <>
            BFC fight
            <br />
            <span className="text-primary">card</span>
          </>
        }
        sub="Weight category, division, club and discipline for every bout — with results once the night is done."
      />
      {segments.map((seg, si) => {
        const list = bouts.filter((b) => b.segment === seg);
        return (
          <Section key={seg} className={si % 2 ? "border-y border-border bg-surface-deep" : ""}>
            <p className="flex items-center gap-2.5 text-xs font-black uppercase tracking-widest text-primary">
              <span aria-hidden className="inline-block h-2.5 w-2.5 rotate-45 bg-primary" />
              {event.name}
            </p>
            <h2 className="mb-6 sm:mb-10 mt-3 text-3xl sm:text-5xl md:text-7xl break-words leading-[.9]">{seg}</h2>
            <div className={`grid gap-6 ${list.length > 1 ? "md:grid-cols-2" : ""}`}>
              {list.map((b) => (
                <BoutCard key={b.left} bout={b} detailed tall={list.length === 1} />
              ))}
            </div>
          </Section>
        );
      })}
    </>
  );
}
