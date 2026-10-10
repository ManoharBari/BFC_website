import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, ChevronDown, Clock3, MapPin, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AthleteCard,
  BoutCard,
  BoutPhotoArea,
  NewsCard,
  PartnersBlock,
  Section,
  SectionHeading,
  darkBtnCls,
  FollowBFC,
} from "@/components/bfc/site";
import { athletes, bouts, event, images, news, results } from "@/lib/bfc-data";

export const metadata: Metadata = {
  title: "Battle For Champions | Where Champions Rise",
  description:
    "Battle For Champions (BFC) — Mauritius' premier combat sports event. BFC 2026, 27 June at Phoenix Gymnasium.",
  openGraph: {
    title: "Battle For Champions | Where Champions Rise",
    description: "Mauritius' premier combat sports event. BFC 2026 at Phoenix Gymnasium.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function HomePage() {
  const main = bouts[0]!;
  return (
    <>
      <section className="relative flex min-h-[800px] items-center overflow-hidden pt-20 md:min-h-[900px]">
        <img
          src={images.heroImage}
          alt="BFC main event fighters facing off in the arena"
          width={1920}
          height={1200}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface-deep/55 via-surface-deep/25 to-background" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 text-center lg:px-8">
          <p className="reveal mb-5 text-[11px] font-bold uppercase text-foreground/70">
            {event.name} · Mauritius
          </p>
          <h1 className="reveal reveal-delay mx-auto max-w-5xl text-6xl leading-[0.84] sm:text-8xl md:text-[9rem]">
            Battle For
            <br />
            <span className="text-primary">Champions</span>
          </h1>
          <p className="mt-7 font-display text-xl font-bold uppercase text-championship md:text-3xl">
            Where champions rise.
          </p>
          <div className="mx-auto mt-7 flex max-w-2xl flex-wrap items-center justify-center gap-x-7 gap-y-3 border-y border-foreground/20 py-4 text-xs font-bold uppercase">
            <span className="flex items-center gap-2">
              <CalendarDays className="text-championship" /> {event.date}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="text-championship" /> {event.venue}
            </span>
          </div>
          <p className="mx-auto mt-7 max-w-2xl text-sm leading-relaxed text-foreground/75 md:text-base">
            Battle For Champions (BFC) is a premier combat sports event bringing together athletes, martial
            artists, and fans for an unforgettable celebration of competitive fighting. Featuring Brazilian
            Jiu-Jitsu, MMA, and other combat sports, BFC is where athletes test their skills, represent their teams,
            and compete for championship glory.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="fight" size="fight">
              <Link href="/media">
                <Play fill="currentColor" /> Watch highlights
              </Link>
            </Button>
            <Button asChild variant="fightOutline" size="fight">
              <Link href="/results">
                View results <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
        <a
          href="#event"
          aria-label="Scroll to next event"
          className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-foreground/55"
        >
          <ChevronDown className="h-7 w-7 animate-bounce" />
        </a>
      </section>

      <section id="event" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            label="Next event"
            title={
              <>
                {event.name}
                <br />
                {event.title}
              </>
            }
            sub="One arena. Multiple disciplines. Athletes ready to leave everything inside the competition space."
          />
          <article className="grid overflow-hidden bg-card-light text-card-light-foreground shadow-fight lg:grid-cols-2">
            <BoutPhotoArea bout={main} tall />
            <div className="flex flex-col justify-center px-6 py-10 text-center md:px-14">
              <p className="text-[11px] font-black uppercase tracking-[0.3em] text-primary">
                Main event · {event.date}
              </p>
              <h3 className="mt-4 text-4xl leading-[.9] md:text-6xl">
                {main.left} <span className="text-primary">vs</span> {main.right}
              </h3>
              <div className="mx-auto mt-8 w-full max-w-md space-y-3 border-y border-card-light-foreground/15 py-6 text-sm font-bold uppercase">
                <p className="flex items-center justify-center gap-3">
                  <CalendarDays className="h-4 w-4 text-primary" /> {event.date}
                </p>
                <p className="flex items-center justify-center gap-3">
                  <Clock3 className="h-4 w-4 text-primary" /> {event.doors}
                </p>
                <p className="flex items-center justify-center gap-3">
                  <MapPin className="h-4 w-4 text-primary" /> {event.venue}
                </p>
              </div>
              <Link href="/events/bfc-2026" className={`${darkBtnCls} mt-8 self-center`}>
                View event <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section id="media" className="grid min-h-[620px] lg:grid-cols-2">
        <div className="relative min-h-[420px]">
          <img
            src={images.actionImage}
            alt="MMA fight action inside the BFC cage"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-surface-deep/35" />
          <Link
            href="/media"
            aria-label="Play BFC highlights"
            className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/60 bg-background/70 backdrop-blur transition-transform hover:scale-110"
          >
            <Play className="h-7 w-7" fill="currentColor" />
          </Link>
        </div>
        <div className="flex flex-col justify-center bg-surface-deep px-6 py-16 md:px-16">
          <p className="text-xs font-black uppercase text-primary">Watch the highlights</p>
          <h2 className="mt-4 text-5xl leading-[.9] md:text-7xl">
            Relive the moments.
            <br />
            Witness the battles.
          </h2>
          <p className="mt-7 max-w-lg text-muted-foreground">
            Official highlights, fight-night moments, athlete performances and behind the scenes.
          </p>
          <Button asChild className="mt-9 self-start" variant="fight" size="fight">
            <Link href="/media">
              <Play fill="currentColor" /> Watch highlights
            </Link>
          </Button>
        </div>
      </section>

      <Section className="border-t border-border">
        <SectionHeading
          label="Explore the fight card"
          title="BFC fight card"
          action={
            <Button asChild variant="fightOutline" size="fight" className="subscribe-cut self-start">
              <Link href="/fight-card">
                Full fight card <ArrowRight />
              </Link>
            </Button>
          }
        />
        <div className="grid gap-6 md:grid-cols-2">
          {bouts
            .filter((b) => b.segment !== "Preliminary Bouts")
            .slice(0, 5)
            .map((b, i) => (
              <BoutCard key={b.left} bout={b} tall={i === 0} className={i === 0 ? "md:col-span-2" : ""} />
            ))}
          <article className="flex flex-col items-center justify-center gap-6 bg-surface-raised px-6 py-12 text-center">
            <p className="text-[11px] font-black uppercase tracking-[0.3em] text-primary">Preliminary bouts</p>
            <h3 className="max-w-xs text-3xl leading-[.9] md:text-4xl">See every bout on the card.</h3>
            <Button asChild variant="fight" size="fight">
              <Link href="/fight-card">
                View full fight card <ArrowRight />
              </Link>
            </Button>
          </article>
        </div>
      </Section>

      <Section className="border-y border-border bg-surface-deep">
        <SectionHeading
          label="Meet the athletes"
          title="Trending athletes"
          action={
            <Button asChild variant="fightOutline" size="fight" className="subscribe-cut self-start">
              <Link href="/athletes">
                View all athletes <ArrowRight />
              </Link>
            </Button>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {athletes.map((a) => (
            <AthleteCard key={a.slug} athlete={a} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          label="News & updates"
          title="Latest news"
          action={
            <Button asChild variant="fightOutline" size="fight" className="subscribe-cut self-start">
              <Link href="/news">
                View all news <ArrowRight />
              </Link>
            </Button>
          }
        />
        <div className="grid gap-6 md:grid-cols-2">
          {news.slice(0, 4).map((n) => (
            <NewsCard key={n.slug} item={n} />
          ))}
        </div>
      </Section>

      <Section className="border-y border-border bg-surface-deep">
        <SectionHeading
          label="BFC results"
          title="Last night's winners"
          action={
            <Button asChild variant="fightOutline" size="fight" className="subscribe-cut self-start">
              <Link href="/results">
                All results <ArrowRight />
              </Link>
            </Button>
          }
        />
        <div className="grid gap-4 md:grid-cols-2">
          {results.map((r) => (
            <div key={r.winner} className="border border-border bg-surface-raised p-6">
              <p className="text-[10px] font-black uppercase tracking-[0.28em] text-primary">
                {r.segment} · {r.division}
              </p>
              <p className="mt-3 font-display text-3xl font-black uppercase leading-none">
                {r.winner} <span className="text-muted-foreground">def.</span> {r.loser}
              </p>
              <p className="mt-3 text-xs font-bold uppercase text-muted-foreground">
                Method: {r.method} · {r.time}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          label="Our partners"
          title="Partners we're proud of"
          action={
            <Button asChild variant="fightOutline" size="fight" className="subscribe-cut self-start">
              <Link href="/partners">
                All partners <ArrowRight />
              </Link>
            </Button>
          }
        />
        <PartnersBlock />
      </Section>

      <FollowBFC />
    </>
  );
}
