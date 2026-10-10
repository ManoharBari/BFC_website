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
  ScrollReveal,
  Section,
  SectionHeading,
  TypingHeadline,
  darkBtnCls,
} from "@/components/bfc/site";
import { FAQSection } from "@/components/bfc/faq-section";
import { ArenaExperienceSection } from "@/components/bfc/arena-experience-section";
import { FeaturedNewsSection } from "@/components/bfc/featured-news-section";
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
      <section className="relative flex min-h-[85vh] sm:min-h-[800px] md:min-h-[900px] items-center overflow-hidden py-16 sm:py-24 md:py-32">
        <picture className="absolute inset-0 h-full w-full">
          <source media="(max-width: 767px)" srcSet={images.heroMobileImage} />
          <source media="(min-width: 768px)" srcSet={images.heroImage} />
          <img
            src={images.heroImage}
            alt="BFC main event fighters facing off in the arena"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            width={1920}
            height={1200}
            className="h-full w-full object-cover object-top sm:object-center"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-surface-deep/80 via-surface-deep/45 to-background md:from-surface-deep/65 md:via-surface-deep/30 md:to-background" />
        <div className="absolute inset-0 bg-radial-[at_50%_35%] from-transparent via-background/30 to-background/80 md:hidden" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="reveal mb-4 sm:mb-5 flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
            {event.name} · Mauritius
          </p>
          <h1 className="reveal reveal-delay mx-auto max-w-5xl text-5xl sm:text-7xl md:text-8xl lg:text-[9rem] leading-[0.86] break-words">
            Battle For
            <br />
            <span className="text-primary">Champions</span>
          </h1>
          <div className="mt-5 sm:mt-7">
            <TypingHeadline className="font-display text-lg sm:text-xl md:text-3xl font-bold uppercase text-championship" />
          </div>
          <div className="mx-auto mt-6 sm:mt-7 flex max-w-2xl flex-wrap items-center justify-center gap-x-5 sm:gap-x-7 gap-y-2 sm:gap-y-3 border-y border-foreground/20 py-3 sm:py-4 text-xs font-bold uppercase">
            <span className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-championship" /> {event.date}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-championship" /> {event.venue}
            </span>
          </div>
          <p className="mx-auto mt-5 sm:mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-foreground/80">
            Mauritius&rsquo; premier combat sports championship — uniting elite MMA, Brazilian Jiu-Jitsu, and martial arts athletes to compete for championship glory.
          </p>
          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild variant="fight" size="fight" className="w-full sm:w-auto">
              <Link href="/media">
                <Play className="h-4 w-4" fill="currentColor" /> Watch highlights
              </Link>
            </Button>
            <Button asChild variant="fightOutline" size="fight" className="w-full sm:w-auto">
              <Link href="/results">
                View results <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
        <a
          href="#event"
          aria-label="Scroll to next event"
          className="absolute bottom-4 sm:bottom-6 left-1/2 z-10 -translate-x-1/2 text-foreground/55 transition-colors hover:text-primary"
        >
          <ChevronDown className="h-6 w-6 sm:h-7 sm:w-7 animate-bounce" />
        </a>
      </section>

      <section id="event" className="py-12 sm:py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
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
              <div className="flex flex-col justify-center px-5 py-8 sm:px-8 sm:py-10 md:px-14 text-center">
                <p className="flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
                 
                  Main event · {event.date}
                </p>
                <h3 className="mt-3 sm:mt-4 text-3xl sm:text-4xl md:text-6xl leading-[.9] break-words">
                  {main.left} <span className="text-primary">vs</span> {main.right}
                </h3>
                <div className="mx-auto mt-6 sm:mt-8 w-full max-w-md space-y-2.5 sm:space-y-3 border-y border-card-light-foreground/15 py-4 sm:py-6 text-xs sm:text-sm font-bold uppercase">
                  <p className="flex items-center justify-center gap-2.5 sm:gap-3">
                    <CalendarDays className="h-4 w-4 text-primary" /> {event.date}
                  </p>
                  <p className="flex items-center justify-center gap-2.5 sm:gap-3">
                    <Clock3 className="h-4 w-4 text-primary" /> {event.doors}
                  </p>
                  <p className="flex items-center justify-center gap-2.5 sm:gap-3">
                    <MapPin className="h-4 w-4 text-primary" /> {event.venue}
                  </p>
                </div>
                <Link href="/events/bfc-2026" className={`${darkBtnCls} mt-6 sm:mt-8 self-center`}>
                  View event <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </ScrollReveal>
        </div>
      </section>

      <section id="media" className="overflow-hidden">
        <ScrollReveal>
          <div className="grid min-h-[480px] sm:min-h-[560px] lg:min-h-[620px] lg:grid-cols-2">
            <div className="relative min-h-[280px] sm:min-h-[380px] lg:min-h-[420px]">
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
                className="absolute left-1/2 top-1/2 flex h-16 w-16 sm:h-20 sm:w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/60 bg-background/70 backdrop-blur transition-all duration-300 hover:scale-115 hover:border-primary hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_30px_rgba(239,68,68,0.6)]"
              >
                <Play className="h-6 w-6 sm:h-7 sm:w-7" fill="currentColor" />
              </Link>
            </div>
            <div className="flex flex-col justify-center bg-surface-deep px-5 py-10 sm:px-8 sm:py-16 md:px-16">
              <div className="flex items-center gap-2">
             
                <p className="text-xs font-black uppercase tracking-[0.25em] text-primary">
                  Watch the highlights
                </p>
              </div>
              <h2 className="mt-3 sm:mt-4 text-3xl sm:text-5xl md:text-7xl leading-[.9] break-words">
                Relive the moments.
                <br />
                Witness the battles.
              </h2>
              <p className="mt-5 sm:mt-7 max-w-lg text-sm sm:text-base text-muted-foreground leading-relaxed">
                Official highlights, fight-night moments, athlete performances and behind the scenes.
              </p>
              <Button asChild className="mt-7 sm:mt-9 self-start" variant="fight" size="fight">
                <Link href="/media">
                  <Play className="h-4 w-4" fill="currentColor" /> Watch highlights
                </Link>
              </Button>
            </div>
          </div>
        </ScrollReveal>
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
            <p className="flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
              <span
                aria-hidden="true"
                className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
              />
              Preliminary bouts
            </p>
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

      <FeaturedNewsSection />

      <ArenaExperienceSection />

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
            <div
              key={r.winner}
              className="border border-border bg-surface-raised p-6 transition-all duration-300 hover:border-primary/50 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.35)]"
            >
              <p className="flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.25em] text-primary">
               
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

      <FAQSection />
    </>
  );
}
