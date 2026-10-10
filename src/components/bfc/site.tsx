"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Play, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { event, partners, type Athlete, type Bout, type news as NewsList } from "@/lib/bfc-data";

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        } ${className}`}
    >
      {children}
    </div>
  );
}

export function TypingHeadline({
  phrases = [
    "Where champions rise.",
    "The premier fight arena.",
    "Mauritius' biggest combat stage.",
    "Championship glory awaits.",
  ],
  className = "",
}: {
  phrases?: string[];
  className?: string;
}) {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState(phrases[0] ?? "");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const phrase = phrases[currentPhraseIndex] ?? phrases[0] ?? "";
    let timeout: NodeJS.Timeout;

    if (!isDeleting && currentText === phrase) {
      timeout = setTimeout(() => setIsDeleting(true), 2400);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
    } else {
      const speed = isDeleting ? 30 : 70;
      timeout = setTimeout(() => {
        setCurrentText((prev) =>
          isDeleting ? phrase.substring(0, prev.length - 1) : phrase.substring(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentPhraseIndex, phrases]);

  return (
    <span className={`inline-flex items-center min-h-[1.5em] ${className}`}>
      <span>{currentText}</span>
      <span className="ml-1.5 inline-block h-[0.85em] w-[3px] bg-championship animate-pulse shadow-[0_0_8px_rgba(217,163,35,0.8)]" />
    </span>
  );
}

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

export function Brand({ showText = true, className = "" }: { showText?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Battle For Champions home"
      className={`group flex items-center gap-2.5 transition-transform duration-300 hover:scale-105 ${className}`}
    >

      {showText ? (
        <span className="font-display text-2xl sm:text-3xl font-black italic tracking-tight text-foreground">
          B<span className="text-primary transition-colors duration-300 group-hover:text-primary-strong">F</span>C
        </span>
      ) : null}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-foreground/10 bg-surface-deep/85 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-7 xl:flex">
          {mainNav.map((i) => {
            const isActive = i.to === "/" ? pathname === "/" : pathname.startsWith(i.to);
            return (
              <Link
                key={i.to}
                href={i.to}
                className={`group relative py-2 text-[11px] font-bold uppercase tracking-wider transition-all duration-300 ${isActive ? "text-primary font-black" : "text-foreground/75 hover:text-foreground hover:-translate-y-0.5"
                  }`}
              >
                <span className="transition-colors duration-200">{i.label}</span>
                <span
                  className={`absolute bottom-0 left-0 h-[2px] transition-all duration-300 ease-out ${isActive
                      ? "w-full bg-primary shadow-[0_0_12px_rgba(239,68,68,0.85)]"
                      : "w-0 bg-primary/80 group-hover:w-full group-hover:shadow-[0_0_8px_rgba(239,68,68,0.6)]"
                    }`}
                />
              </Link>
            );
          })}
          <div className="group relative">
            <button
              type="button"
              className="group relative flex items-center gap-1.5 py-2 text-[11px] font-bold uppercase tracking-wider text-foreground/75 transition-all duration-300 hover:text-foreground hover:-translate-y-0.5 cursor-pointer"
            >
              <span>More</span>
              <ChevronDown className="h-3 w-3 text-primary transition-transform duration-300 group-hover:rotate-180" />
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary/80 transition-all duration-300 ease-out group-hover:w-full group-hover:shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
            </button>
            <div className="invisible absolute right-0 top-full w-56 pt-2 opacity-0 -translate-y-2 transition-all duration-200 ease-out group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0">
              <div className="border border-border/80 bg-surface-deep/95 p-2 shadow-2xl backdrop-blur-md rounded-xs">
                {moreNav.map((i) => {
                  const isActive = pathname.startsWith(i.to);
                  return (
                    <Link
                      key={i.to}
                      href={i.to}
                      className={`group flex items-center justify-between px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider transition-all duration-200 rounded-xs hover:translate-x-1.5 ${isActive
                          ? "text-primary font-black bg-surface-raised"
                          : "text-foreground/75 hover:bg-surface-raised hover:text-primary"
                        }`}
                    >
                      <span>{i.label}</span>
                      <ArrowRight className="h-3 w-3 opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 text-primary" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </nav>
        <div className="hidden xl:block">
          <Button asChild variant="fight" size="fight" className="group">
            <Link href="/events/bfc-2026">
              <span>View event</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
        <div className="flex items-center gap-2 xl:hidden">
          <Button asChild variant="fight" size="sm" className="h-9 px-3 text-[10px] sm:h-10 sm:px-4 sm:text-xs">
            <Link href="/events/bfc-2026">BFC 2026</Link>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="ghost" className="h-10 w-10 text-foreground" aria-label="Open menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent className="flex flex-col justify-between overflow-y-auto border-border bg-surface-deep px-6 py-8">
              <div>
                <div className="flex items-center justify-between border-b border-border pb-5">
                  <Brand />
                  <span className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-0.5 text-[9px] font-black uppercase tracking-widest text-primary">
                    27 June 2026
                  </span>
                </div>
                <SheetTitle className="sr-only">Battle For Champions Navigation</SheetTitle>
                <div className="mt-6">
                  <p className="text-[10px] font-black uppercase tracking-widest text-primary">Main Menu</p>
                  <nav className="mt-3 flex flex-col space-y-1">
                    {mainNav.map((i) => {
                      const isActive = i.to === "/" ? pathname === "/" : pathname.startsWith(i.to);
                      return (
                        <SheetClose asChild key={i.to}>
                          <Link
                            href={i.to}
                            className={`flex items-center justify-between rounded px-3 py-2 font-display text-2xl font-black uppercase transition-colors ${isActive
                                ? "bg-primary text-primary-foreground"
                                : "text-foreground hover:bg-surface-raised hover:text-primary"
                              }`}
                          >
                            <span>{i.label}</span>
                            <ArrowRight className="h-4 w-4 opacity-50" />
                          </Link>
                        </SheetClose>
                      );
                    })}
                  </nav>
                </div>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">More</p>
                  <nav className="mt-2 grid grid-cols-2 gap-2">
                    {moreNav.map((i) => {
                      const isActive = pathname.startsWith(i.to);
                      return (
                        <SheetClose asChild key={i.to}>
                          <Link
                            href={i.to}
                            className={`rounded px-2.5 py-2 font-display text-lg font-bold uppercase transition-colors ${isActive
                                ? "text-primary font-black bg-surface-raised"
                                : "text-foreground/75 hover:bg-surface-raised hover:text-primary"
                              }`}
                          >
                            {i.label}
                          </Link>
                        </SheetClose>
                      );
                    })}
                  </nav>
                </div>
              </div>
              <div className="mt-8 border-t border-border pt-6">
                <SheetClose asChild>
                  <Button asChild variant="fight" className="w-full">
                    <Link href="/fight-card">
                      Explore Fight Card <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </SheetClose>
                <div className="mt-5 flex justify-center gap-3">
                  {socialLinks.map(({ label, icon }) => (
                    <a
                      key={label}
                      href="#"
                      aria-label={label}
                      className="flex h-9 w-9 items-center justify-center rounded bg-foreground/10 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      {icon}
                    </a>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export function PageHero({
  label,
  title,
  sub,
  image,
  mobileImage,
}: {
  label: string;
  title: React.ReactNode;
  sub?: string;
  image?: string;
  mobileImage?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border pb-12 pt-28 sm:pb-16 sm:pt-36 md:pb-24 md:pt-44">
      {image ? (
        <>
          <picture className="absolute inset-0 h-full w-full">
            {mobileImage ? <source media="(max-width: 767px)" srcSet={mobileImage} /> : null}
            <img
              src={image}
              alt=""
              fetchPriority="high"
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-top sm:object-center opacity-35"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-surface-deep/80 via-surface-deep/45 to-background md:from-surface-deep/75 md:via-surface-deep/40 md:to-background" />
        </>
      ) : (
        <div aria-hidden className="footer-dots absolute inset-0" />
      )}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
          <span
            aria-hidden="true"
            className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
          />
          {label}
        </p>
        <h1 className="mt-4 max-w-5xl text-4xl sm:text-6xl md:text-8xl lg:text-9xl leading-[.88] break-words">{title}</h1>
        {sub ? <p className="mt-5 sm:mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground">{sub}</p> : null}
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
    <div className="mb-8 sm:mb-12 flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
      <div>
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
          <span
            aria-hidden="true"
            className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
          />
          {label}
        </p>
        <h2 className="mt-3 text-3xl sm:text-5xl md:text-7xl leading-[.9] break-words">{title}</h2>
      </div>
      {sub ? <p className="max-w-sm text-sm sm:text-base text-muted-foreground">{sub}</p> : null}
      {action}
    </div>
  );
}

export function BoutPhotoArea({ bout, tall = false }: { bout: Bout; tall?: boolean }) {
  return (
    <div className={`card-photo relative flex items-end justify-center border-b border-foreground/10 ${tall ? "h-64 sm:h-80 md:h-96" : "h-56 sm:h-64 md:h-72"}`}>
      <span className="absolute left-1/2 top-3 sm:top-4 z-10 -translate-x-1/2 text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-card-light-foreground/60 whitespace-nowrap">
        {event.dateChip}
      </span>
      <img
        src={bout.leftImg}
        alt={bout.left}
        loading="lazy"
        width={768}
        height={1152}
        className="h-[88%] max-w-[45%] w-auto object-contain object-bottom pointer-events-none transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <span
        aria-hidden
        className="z-10 -mx-3 sm:-mx-5 md:-mx-7 mb-4 sm:mb-8 font-display text-4xl sm:text-6xl md:text-8xl font-black italic leading-none text-primary select-none transition-transform duration-300 group-hover:scale-110"
      >
        VS
      </span>
      <img
        src={bout.rightImg}
        alt={bout.right}
        loading="lazy"
        width={768}
        height={1152}
        className="h-[88%] max-w-[45%] w-auto -scale-x-100 object-contain object-bottom pointer-events-none transition-transform duration-500 ease-out group-hover:-scale-x-105 group-hover:scale-y-105"
      />
    </div>
  );
}

export const darkBtnCls =
  "subscribe-cut inline-flex h-11 sm:h-12 items-center gap-2 bg-card-light-foreground px-5 sm:px-7 text-xs font-bold uppercase tracking-wider text-card-light transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_25px_rgba(239,68,68,0.5)] hover:-translate-y-0.5 active:scale-[0.98]";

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
    <article className={`group flex flex-col overflow-hidden bg-card-light text-card-light-foreground shadow-fight transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.35)] ${className}`}>
      <BoutPhotoArea bout={bout} tall={tall} />
      <div className="flex flex-1 flex-col items-center px-4 py-6 sm:px-6 sm:py-8 text-center">
        <p className="flex items-center justify-center gap-1.5 text-xs font-black uppercase tracking-[0.25em] text-primary">
         
          {bout.segment}
        </p>
        <h3 className="mt-2 sm:mt-3 text-2xl sm:text-3xl md:text-4xl break-words leading-tight transition-colors duration-200 group-hover:text-primary">
          {bout.left} <span className="text-primary">vs</span> {bout.right}
        </h3>
        <p className="mt-1.5 sm:mt-2 text-xs font-bold uppercase tracking-widest text-card-light-foreground/60">
          {bout.discipline} · {bout.weight}
        </p>
        {detailed ? (
          <dl className="mt-5 sm:mt-6 grid w-full max-w-md grid-cols-1 sm:grid-cols-2 gap-px border border-card-light-foreground/10 bg-card-light-foreground/10 text-left text-xs">
            {[
              ["Division", bout.division],
              ["Weight", bout.weight],
              ["Clubs", `${bout.leftTeam} / ${bout.rightTeam}`],
              ["Result", bout.result],
            ].map(([k, v]) => (
              <div key={k} className="bg-card-light p-3">
                <dt className="font-black uppercase tracking-wider text-card-light-foreground/50">{k}</dt>
                <dd className="mt-1 font-bold break-words">{v}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <Link href="/fight-card" className={`${darkBtnCls} mt-5 sm:mt-6`}>
            View details <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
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
      className="group block overflow-hidden border border-border bg-surface-raised transition-all duration-300 hover:border-championship/60 hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(217,163,35,0.18)] focus-visible:outline-championship"
    >
      <div className="relative h-72 sm:h-80 md:h-[22rem] overflow-hidden bg-card">
        <span
          aria-hidden
          className="pointer-events-none select-none absolute inset-x-0 top-0 overflow-hidden whitespace-nowrap text-center font-display text-[5.5rem] sm:text-[6.5rem] md:text-[7.4rem] font-black uppercase leading-[.78] text-foreground/[0.07] transition-all duration-500 group-hover:text-foreground/[0.12]"
        >
          {athlete.name}
        </span>
        <span
          className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-foreground/15 bg-surface-deep text-[10px] font-black transition-colors duration-300 group-hover:border-championship group-hover:text-championship"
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
          className="absolute inset-x-0 bottom-0 mx-auto h-[92%] sm:h-[95%] w-auto max-w-none object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
      </div>
      <div className="athlete-name-cut relative z-10 -mt-7 bg-background px-4 pb-6 pt-11 sm:pt-12 text-center transition-colors duration-300 group-hover:bg-surface-deep">
        <h3 className="text-2xl sm:text-3xl leading-none break-words transition-colors duration-300 group-hover:text-championship">{athlete.name}</h3>
        <p className="mt-1.5 sm:mt-2 text-[10px] font-black uppercase tracking-[0.22em] text-muted-foreground">
          &ldquo;{athlete.nickname}&rdquo;
        </p>
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-border px-4 sm:px-5 py-4 sm:py-5 text-[10px] font-black uppercase tracking-wider text-foreground/65">
        <span className="truncate">
          {athlete.discipline} · {athlete.weight}
        </span>
        <span className="shrink-0 text-championship font-black">
          {athlete.record.w}–{athlete.record.l}–{athlete.record.d}
        </span>
      </div>
    </Link>
  );
}

export function NewsCard({ item }: { item: (typeof NewsList)[number] }) {
  return (
    <article className="group flex flex-col sm:flex-row overflow-hidden bg-card-light text-card-light-foreground shadow-fight transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(239,68,68,0.25)]">
      <div className="relative w-full sm:w-1/2 shrink-0 overflow-hidden min-h-48 sm:min-h-56">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-48 sm:h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
        />
        <span
          aria-hidden
          className="subscribe-cut absolute left-1/2 top-1/2 flex h-12 w-12 sm:h-14 sm:w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-primary text-primary-foreground transition-all duration-300 group-hover:scale-115 group-hover:bg-primary-strong group-hover:shadow-[0_0_20px_rgba(239,68,68,0.6)]"
        >
          <Play className="h-5 w-5 sm:h-6 sm:w-6" fill="currentColor" />
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center px-5 py-6 sm:px-6 sm:py-8 md:px-8">
        <p className="flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.25em] text-primary">
          
          {item.category}
        </p>
        <h3 className="mt-2.5 sm:mt-3 text-xl sm:text-2xl md:text-3xl leading-snug break-words transition-colors duration-200 group-hover:text-primary">{item.title}</h3>
        <p className="mt-3 sm:mt-4 text-xs font-bold text-card-light-foreground/55">{item.date}</p>
      </div>
    </article>
  );
}

export function PartnerLogo({ name, icon }: { name: string; icon: React.ReactNode }) {
  return (
    <div className="flex h-14 w-14 sm:h-16 sm:w-16 flex-col items-center justify-center gap-1 rounded-full border-2 border-current px-1 text-center opacity-75 transition-all duration-300 hover:opacity-100 hover:scale-115 hover:border-primary hover:text-primary hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] cursor-pointer">
      <span aria-hidden className="[&>svg]:h-4 [&>svg]:w-4 sm:[&>svg]:h-5 sm:[&>svg]:w-5 transition-transform duration-300 hover:rotate-6">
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
        <div className="flex flex-1 items-center px-6 py-10 sm:px-8 sm:py-14 md:px-14">
          <h3 className="max-w-md text-3xl sm:text-5xl md:text-6xl leading-[.92] text-primary-foreground break-words">
            Trusted by champions of the fight game
          </h3>
        </div>
        <div className="bg-card-light px-6 py-6 sm:px-8 sm:py-8 text-card-light-foreground md:px-14">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-7">
            {partners.slice(0, 5).map((p) => (
              <PartnerLogo key={p.name} {...p} />
            ))}
          </div>
        </div>
      </article>
      <article className="partner-cut-right flex flex-col bg-surface-deep">
        <div className="bg-foreground/[0.12] py-6 pl-12 pr-6 sm:py-8 sm:pl-24 sm:pr-8 md:pl-36 md:pr-12 lg:pl-40 lg:pr-14 text-foreground/85">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-7">
            {partners.slice(4, 8).map((p) => (
              <PartnerLogo key={p.name} {...p} />
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col justify-center px-6 py-10 sm:px-8 sm:py-14 md:px-14">
          <h3 className="max-w-md text-3xl sm:text-5xl md:text-6xl leading-[.92] break-words">Our partners</h3>
          <p className="mt-4 sm:mt-6 max-w-md leading-relaxed text-sm sm:text-base text-muted-foreground">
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

export function Section({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <section className={`py-12 sm:py-16 md:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={delay}>{children}</ScrollReveal>
      </div>
    </section>
  );
}
