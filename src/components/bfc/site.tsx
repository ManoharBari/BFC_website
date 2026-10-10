"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight, ChevronDown, Menu, Play, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { event, partners, type Athlete, type Bout, type news as NewsList } from "@/lib/bfc-data";

export const mainNav = [
  { label: "Home", to: "/" },
  { label: "About BFC", to: "/about" },
  { label: "Events", to: "/events" },
  { label: "Athletes", to: "/athletes" },
  { label: "Results", to: "/results" },
  { label: "Media", to: "/media" },
  { label: "News", to: "/news" },
] as const;

export const moreNav = [
  { label: "Fight Card", to: "/fight-card" },
  { label: "Partners", to: "/partners" },
  { label: "Contact", to: "/contact" },
  { label: "Rankings", to: "/rankings" },
  { label: "Rankings History", to: "/rankings-history" },
  { label: "Shop", to: "/shop" },
] as const;

export const allNav = [...mainNav, ...moreNav];

export function Brand() {
  return (
    <Link href="/" aria-label="Battle For Champions home" className="font-display text-3xl font-black italic text-foreground">
      B<span className="text-primary">F</span>C
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const linkCls = "text-[11px] font-bold uppercase transition-colors hover:text-primary";

  return (
    <header className="absolute inset-x-0 top-0 z-30 border-b border-foreground/10 bg-surface-deep/70 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">
          {mainNav.map((i) => {
            const isActive = i.to === "/" ? pathname === "/" : pathname.startsWith(i.to);
            return (
              <Link
                key={i.to}
                href={i.to}
                className={`${linkCls} ${isActive ? "text-primary font-black" : "text-foreground/65"}`}
              >
                {i.label}
              </Link>
            );
          })}
          <div className="group relative">
            <button type="button" className={`${linkCls} text-foreground/65 flex items-center gap-1`}>
              More <ChevronDown className="h-3 w-3" />
            </button>
            <div className="invisible absolute right-0 top-full w-52 pt-4 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="border border-border bg-surface-deep p-2">
                {moreNav.map((i) => {
                  const isActive = pathname.startsWith(i.to);
                  return (
                    <Link
                      key={i.to}
                      href={i.to}
                      className={`${linkCls} block px-3 py-2.5 ${isActive ? "text-primary font-black" : "text-foreground/65"}`}
                    >
                      {i.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </nav>
        <div className="hidden xl:block">
          <Button asChild variant="fight" size="fight">
            <Link href="/events/bfc-2026">
              View event <ArrowRight />
            </Link>
          </Button>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button size="icon" variant="ghost" className="xl:hidden" aria-label="Open menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent className="overflow-y-auto border-border bg-surface-deep">
            <SheetTitle className="font-display text-2xl uppercase">BFC Menu</SheetTitle>
            <nav className="mt-8 flex flex-col gap-4">
              {allNav.map((i) => (
                <SheetClose asChild key={i.to}>
                  <Link href={i.to} className="font-display text-2xl font-black uppercase">
                    {i.label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export function PageHero({
  label,
  title,
  sub,
  image,
}: {
  label: string;
  title: React.ReactNode;
  sub?: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border pb-16 pt-40 md:pb-24 md:pt-48">
      {image ? (
        <>
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface-deep/60 to-background" />
        </>
      ) : (
        <div aria-hidden className="footer-dots absolute inset-0" />
      )}
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <p className="flex items-center gap-2.5 text-xs font-black uppercase tracking-widest text-primary">
          <span aria-hidden className="inline-block h-2.5 w-2.5 rotate-45 bg-championship" />
          {label}
        </p>
        <h1 className="mt-4 max-w-5xl text-6xl leading-[.86] md:text-8xl">{title}</h1>
        {sub ? <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{sub}</p> : null}
      </div>
    </section>
  );
}

export function SectionHeading({
  label,
  title,
  sub,
  action,
}: {
  label: string;
  title: React.ReactNode;
  sub?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div>
        <p className="flex items-center gap-2.5 text-xs font-black uppercase tracking-widest text-primary">
          <span aria-hidden className="inline-block h-2.5 w-2.5 rotate-45 bg-championship" />
          {label}
        </p>
        <h2 className="mt-3 text-5xl leading-[.9] md:text-7xl">{title}</h2>
      </div>
      {sub ? <p className="max-w-sm text-muted-foreground">{sub}</p> : null}
      {action}
    </div>
  );
}

export function BoutPhotoArea({ bout, tall = false }: { bout: Bout; tall?: boolean }) {
  return (
    <div className={`card-photo relative flex items-end justify-center border-b border-foreground/10 ${tall ? "h-80 md:h-96" : "h-72"}`}>
      <span className="absolute left-1/2 top-4 z-10 -translate-x-1/2 text-xs font-black uppercase tracking-[0.3em] text-card-light-foreground/60">
        {event.dateChip}
      </span>
      <img
        src={bout.leftImg}
        alt={bout.left}
        loading="lazy"
        width={768}
        height={1152}
        className="h-[86%] w-auto object-contain object-bottom"
      />
      <span
        aria-hidden
        className="z-10 -mx-5 mb-8 font-display text-7xl font-black italic leading-none text-primary md:-mx-7 md:text-8xl"
      >
        VS
      </span>
      <img
        src={bout.rightImg}
        alt={bout.right}
        loading="lazy"
        width={768}
        height={1152}
        className="h-[86%] w-auto -scale-x-100 object-contain object-bottom"
      />
    </div>
  );
}

export const darkBtnCls =
  "subscribe-cut inline-flex h-12 items-center gap-2 bg-card-light-foreground px-7 text-xs font-bold uppercase tracking-wider text-card-light transition-colors hover:bg-primary hover:text-primary-foreground";

export function BoutCard({
  bout,
  tall = false,
  detailed = false,
  className = "",
}: {
  bout: Bout;
  tall?: boolean;
  detailed?: boolean;
  className?: string;
}) {
  return (
    <article className={`flex flex-col overflow-hidden bg-card-light text-card-light-foreground ${className}`}>
      <BoutPhotoArea bout={bout} tall={tall} />
      <div className="flex flex-1 flex-col items-center px-6 py-8 text-center">
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-primary">{bout.segment}</p>
        <h3 className="mt-3 text-3xl md:text-4xl">
          {bout.left} <span className="text-primary">vs</span> {bout.right}
        </h3>
        <p className="mt-2 text-xs font-bold uppercase tracking-widest text-card-light-foreground/60">
          {bout.discipline} · {bout.weight}
        </p>
        {detailed ? (
          <dl className="mt-6 grid w-full max-w-md grid-cols-2 gap-px border border-card-light-foreground/10 bg-card-light-foreground/10 text-left text-xs">
            {[
              ["Division", bout.division],
              ["Weight", bout.weight],
              ["Clubs", `${bout.leftTeam} / ${bout.rightTeam}`],
              ["Result", bout.result],
            ].map(([k, v]) => (
              <div key={k} className="bg-card-light p-3">
                <dt className="font-black uppercase tracking-wider text-card-light-foreground/50">{k}</dt>
                <dd className="mt-1 font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <Link href="/fight-card" className={`${darkBtnCls} mt-6`}>
            View details <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </article>
  );
}

export function AthleteCard({ athlete }: { athlete: Athlete }) {
  return (
    <Link
      href={`/athletes/${athlete.slug}`}
      className="group block overflow-hidden border border-border bg-surface-raised transition-colors hover:border-championship/50 focus-visible:outline-championship"
    >
      <div className="relative h-80 overflow-hidden bg-card md:h-[22rem]">
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 overflow-hidden whitespace-nowrap text-center font-display text-[7.4rem] font-black uppercase leading-[.78] text-foreground/[0.07]"
        >
          {athlete.name}
        </span>
        <span
          className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-foreground/15 bg-surface-deep text-[10px] font-black"
          aria-label="Mauritius"
        >
          MU
        </span>
        <img
          src={athlete.image}
          alt={athlete.name}
          loading="lazy"
          width={768}
          height={1152}
          className="absolute inset-x-0 bottom-0 mx-auto h-[95%] w-auto max-w-none object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.035]"
        />
      </div>
      <div className="athlete-name-cut relative z-10 -mt-7 bg-background px-4 pb-6 pt-12 text-center">
        <h3 className="text-3xl leading-none">{athlete.name}</h3>
        <p className="mt-2 text-[10px] font-black uppercase tracking-[0.22em] text-muted-foreground">
          &ldquo;{athlete.nickname}&rdquo;
        </p>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-border px-5 py-5 text-[10px] font-black uppercase tracking-wider text-foreground/65">
        <span>
          {athlete.discipline} · {athlete.weight}
        </span>
        <span className="text-championship">
          {athlete.record.w}–{athlete.record.l}–{athlete.record.d}
        </span>
      </div>
    </Link>
  );
}

export function NewsCard({ item }: { item: (typeof NewsList)[number] }) {
  return (
    <article className="group flex overflow-hidden bg-card-light text-card-light-foreground shadow-fight">
      <div className="relative w-1/2 shrink-0 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full min-h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          aria-hidden
          className="subscribe-cut absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-primary text-primary-foreground"
        >
          <Play className="h-6 w-6" fill="currentColor" />
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center px-6 py-8 md:px-8">
        <p className="text-[10px] font-black uppercase tracking-[0.28em] text-primary">{item.category}</p>
        <h3 className="mt-3 text-2xl leading-[.95] md:text-3xl">{item.title}</h3>
        <p className="mt-4 text-xs font-bold text-card-light-foreground/55">{item.date}</p>
      </div>
    </article>
  );
}

export function PartnerLogo({ name, icon }: { name: string; icon: React.ReactNode }) {
  return (
    <div className="flex h-16 w-16 flex-col items-center justify-center gap-1 rounded-full border-2 border-current px-1.5 text-center opacity-75 transition-opacity hover:opacity-100">
      <span aria-hidden className="[&>svg]:h-5 [&>svg]:w-5">
        {icon}
      </span>
      <span className="text-[7px] font-black uppercase leading-tight tracking-wider">{name}</span>
    </div>
  );
}

export function PartnersBlock() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <article className="partner-cut-left flex flex-col bg-primary">
        <div className="flex flex-1 items-center px-8 py-14 md:px-14">
          <h3 className="max-w-md text-5xl leading-[.92] text-primary-foreground md:text-6xl">
            Trusted by champions of the fight game
          </h3>
        </div>
        <div className="bg-card-light px-8 py-8 text-card-light-foreground md:px-14">
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-6 sm:justify-between">
            {partners.slice(0, 5).map((p) => (
              <PartnerLogo key={p.name} {...p} />
            ))}
          </div>
        </div>
      </article>
      <article className="partner-cut-right flex flex-col bg-surface-deep">
        <div className="bg-foreground/[0.12] py-8 pl-28 pr-8 text-foreground/85 md:pl-40 md:pr-14">
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-6 sm:justify-between">
            {partners.slice(4, 8).map((p) => (
              <PartnerLogo key={p.name} {...p} />
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col justify-center px-8 py-14 md:px-14">
          <h3 className="max-w-md text-5xl leading-[.92] md:text-6xl">Our partners</h3>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
            BFC is proud to collaborate with organisations and partners who share our commitment to developing combat sports and supporting athletes.
          </p>
        </div>
      </article>
    </div>
  );
}

export const socialLinks = [
  {
    label: "Facebook",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <div>
      <p className="font-display text-base font-black uppercase tracking-wide">BFC Newsletter</p>
      {done ? (
        <p className="mt-6 border border-primary/50 bg-primary/10 px-4 py-3 text-sm font-bold uppercase text-primary">
          You&rsquo;re on the list. See you at BFC 2026.
        </p>
      ) : (
        <form
          className="mt-6"
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) setDone(true);
          }}
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="h-12 w-full border border-foreground/15 bg-background/70 px-4 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
          <button
            type="submit"
            className="subscribe-cut mt-3 h-12 w-full bg-primary text-xs font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary-strong"
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}

export function SiteFooter() {
  const cls = "text-[11px] font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary";
  return (
    <footer className="relative overflow-hidden bg-surface-deep">
      <div aria-hidden className="footer-dots absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 pt-16 md:pt-20 lg:px-8">
        <div className="grid gap-12 pb-16 md:grid-cols-2 md:pb-24 lg:grid-cols-[1.3fr_.7fr_.7fr_1.1fr]">
          <div>
            <Brand />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Battle For Champions brings Mauritius&rsquo; fighters, martial artists, teams and fans together for a true celebration of combat sports.
            </p>
          </div>
          <nav aria-label="Explore">
            <p className="font-display text-base font-black uppercase tracking-wide">Explore</p>
            <ul className="mt-6 space-y-3">
              {mainNav.map((i) => (
                <li key={i.to}>
                  <Link href={i.to} className={cls}>
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="More">
            <p className="font-display text-base font-black uppercase tracking-wide">More</p>
            <ul className="mt-6 space-y-3">
              {moreNav.map((i) => (
                <li key={i.to}>
                  <Link href={i.to} className={cls}>
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Newsletter />
        </div>
      </div>
      <div aria-hidden className="relative h-[24vw] select-none overflow-hidden md:h-[21vw]">
        <span className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 font-display text-[26vw] font-black italic leading-[0.8] text-foreground/[0.045] md:text-[23vw]">
          BFC
        </span>
      </div>
      <div className="relative border-t border-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-7 md:flex-row lg:px-8">
          <p className="text-xs text-muted-foreground">© Copyright 2026 Battle For Champions. All rights reserved</p>
          <div className="flex gap-3">
            {socialLinks.map(({ label, icon }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center bg-foreground/10 transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">{children}</div>
    </section>
  );
}

export function FollowBFC() {
  return (
    <section className="border-t border-border bg-surface-raised py-20 text-center">
      <Trophy className="mx-auto h-10 w-10 text-championship" />
      <h2 className="mx-auto mt-5 max-w-4xl text-5xl leading-[.9] md:text-7xl">Follow BFC</h2>
      <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
        Event announcements, fight cards, athlete updates and highlights — first.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        {socialLinks.map(({ label, icon }) => (
          <a
            key={label}
            href="#"
            aria-label={label}
            className="flex h-14 w-14 items-center justify-center bg-primary text-primary-foreground transition-colors hover:bg-primary-strong [&>svg]:h-5 [&>svg]:w-5"
          >
            {icon}
          </a>
        ))}
      </div>
    </section>
  );
}
