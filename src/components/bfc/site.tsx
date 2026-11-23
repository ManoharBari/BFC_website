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

export const navCategories = [
  {
    type: "link" as const,
    label: "Home",
    to: "/",
  },
  {
    type: "dropdown" as const,
    label: "Pages",
    items: [
      { label: "About Us", to: "/about" },
      { label: "Pricing & Tickets", to: "/pricing" },
      { label: "Partners & Sponsors", to: "/partners" },
      { label: "Official Shop", to: "/shop" },
    ],
  },
  {
    type: "dropdown" as const,
    label: "SportsPress",
    items: [
      { label: "Athletes Roster", to: "/athletes" },
      { label: "Events Calendar", to: "/events" },
      { label: "Fight Card BFC 2026", to: "/fight-card" },
      { label: "Rankings & Results", to: "/results" },
      { label: "Rankings History", to: "/rankings-history" },
    ],
  },
  {
    type: "dropdown" as const,
    label: "News",
    items: [
      { label: "All News & Articles", to: "/news" },
      { label: "Media Highlights & Videos", to: "/media" },
    ],
  },
  {
    type: "link" as const,
    label: "Contact",
    to: "/contact",
  },
];

export const mainNav = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Events", to: "/events" },
  { label: "Athletes", to: "/athletes" },
  { label: "Results", to: "/results" },
  { label: "Media", to: "/media" },
  { label: "News", to: "/news" },
] as const;

export const moreNav = [
  { label: "Pricing", to: "/pricing" },
  { label: "Fight Card", to: "/fight-card" },
  { label: "Partners", to: "/partners" },
  { label: "Contact", to: "/contact" },
  { label: "Rankings", to: "/results" },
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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 backdrop-blur-md bg-black/70 border-b border-foreground/10 ${
        isScrolled ? "shadow-[0_10px_30px_rgba(0,0,0,0.5)] border-white/15" : ""
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Brand />
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {navCategories.map((item) => {
            if (item.type === "link") {
              const isActive = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  href={item.to}
                  className={`group relative py-2 text-[12px] font-black uppercase tracking-wider transition-all duration-300 ${
                    isActive ? "text-primary font-black" : "text-foreground/80 hover:text-foreground hover:-translate-y-0.5"
                  }`}
                >
                  <span className="transition-colors duration-200">{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] transition-all duration-300 ease-out ${
                      isActive
                        ? "w-full bg-primary shadow-[0_0_12px_rgba(239,68,68,0.85)]"
                        : "w-0 bg-primary/80 group-hover:w-full group-hover:shadow-[0_0_8px_rgba(239,68,68,0.6)]"
                    }`}
                  />
                </Link>
              );
            }

            // Dropdown items (Pages, SportsPress, News)
            const isAnySubActive = item.items.some((sub) => pathname.startsWith(sub.to));

            return (
              <div key={item.label} className="group relative">
                <button
                  type="button"
                  className={`group relative flex items-center gap-1.5 py-2 text-[12px] font-black uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 cursor-pointer ${
                    isAnySubActive ? "text-primary font-black" : "text-foreground/80 hover:text-foreground"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-primary transition-transform duration-300 group-hover:rotate-180" />
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] transition-all duration-300 ease-out ${
                      isAnySubActive
                        ? "w-full bg-primary shadow-[0_0_12px_rgba(239,68,68,0.85)]"
                        : "w-0 bg-primary/80 group-hover:w-full group-hover:shadow-[0_0_8px_rgba(239,68,68,0.6)]"
                    }`}
                  />
                </button>
                <div className="invisible absolute left-0 top-full w-56 pt-2 opacity-0 -translate-y-2 transition-all duration-200 ease-out group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 z-50">
                  <div className="border border-white/10 bg-black/70 p-2 shadow-2xl backdrop-blur-md rounded-xs">
                    {item.items.map((sub) => {
                      const isActive = pathname.startsWith(sub.to);
                      return (
                        <Link
                          key={sub.to}
                          href={sub.to}
                          className={`group flex items-center justify-between px-3.5 py-2.5 text-[11px] font-black uppercase tracking-wider transition-all duration-200 rounded-xs hover:translate-x-1.5 ${
                            isActive
                              ? "text-primary font-black bg-white/10"
                              : "text-foreground/90 hover:bg-white/10 hover:text-primary"
                          }`}
                        >
                          <span>{sub.label}</span>
                          <ArrowRight className="h-3 w-3 opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 text-primary" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>
        <div className="hidden lg:block">
          <Button asChild variant="fight" size="fight" className="subscribe-cut group">
            <Link href="/pricing">
              <span>Join BFC</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <Button asChild variant="fight" size="sm" className="subscribe-cut h-9 px-3 text-[10px] sm:h-10 sm:px-4 sm:text-xs">
            <Link href="/pricing">Join BFC</Link>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="ghost" className="h-10 w-10 text-foreground" aria-label="Open menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent className="flex w-[min(88vw,390px)] flex-col justify-between overflow-y-auto border-l border-white/10 bg-[#11100f] px-5 pb-6 pt-5 sm:px-7">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4 pr-9">
                  <div>
                    <Brand className="gap-0" />
                    <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/45">Battle for Champions</p>
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.18em] text-championship">Mauritius</span>
                </div>
                <SheetTitle className="sr-only">Battle For Champions Navigation</SheetTitle>
                <div className="mt-5 rounded-sm border border-white/10 bg-white/[0.035] px-4 py-3">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-foreground/45">Next event</p>
                  <div className="mt-1.5 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-xl font-black uppercase leading-none text-foreground">Fight Card BFC 2026</p>
                      <p className="mt-1 text-xs text-foreground/55">The next night of champions</p>
                    </div>
                    <SheetClose asChild>
                      <Link href="/fight-card" aria-label="View Fight Card BFC 2026" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground transition-colors hover:bg-primary-strong">
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </SheetClose>
                  </div>
                </div>
                <div className="mt-6 space-y-5">
                  {navCategories.map((cat) => {
                    if (cat.type === "link") {
                      const isActive = cat.to === "/" ? pathname === "/" : pathname.startsWith(cat.to);
                      return (
                        <div key={cat.to}>
                          <SheetClose asChild>
                            <Link
                              href={cat.to}
                              className={`flex min-h-12 items-center justify-between border-l-2 px-4 py-2 font-display text-2xl font-black uppercase transition-colors ${
                                isActive
                                  ? "border-primary bg-primary/10 text-primary"
                                  : "border-transparent text-foreground hover:bg-white/[0.04] hover:text-primary"
                              }`}
                            >
                              <span>{cat.label}</span>
                              <ArrowRight className="h-4 w-4 opacity-45" />
                            </Link>
                          </SheetClose>
                        </div>
                      );
                    }

                    return (
                      <div key={cat.label} className="border-t border-white/10 pt-3">
                        <p className="px-3 text-[10px] font-black uppercase tracking-[0.2em] text-championship">
                          {cat.label}
                        </p>
                        <nav className="mt-2 flex flex-col space-y-1">
                          {cat.items.map((sub) => {
                            const isActive = pathname.startsWith(sub.to);
                            return (
                              <SheetClose asChild key={sub.to}>
                                <Link
                                  href={sub.to}
                                  className={`flex min-h-11 items-center justify-between border-l-2 px-4 py-2 font-display text-lg font-bold uppercase transition-colors ${
                                    isActive
                                      ? "border-primary bg-white/[0.045] font-black text-primary"
                                      : "border-transparent text-foreground/75 hover:bg-white/[0.035] hover:text-foreground"
                                  }`}
                                >
                                  <span>{sub.label}</span>
                                  {isActive ? <span className="h-1.5 w-1.5 rounded-full bg-primary" /> : null}
                                </Link>
                              </SheetClose>
                            );
                          })}
                        </nav>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="mt-8 border-t border-white/10 pt-5">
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
    <section className="relative overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-36 md:pb-24 md:pt-44">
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
  className = "",
  light = false,
}: {
  label: string;
  title: React.ReactNode;
  sub?: string;
  action?: React.ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <div className={`mb-8 sm:mb-12 flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end ${className}`}>
      <div>
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
          <span
            aria-hidden="true"
            className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
          />
          {label}
        </p>
        <h2 className={`mt-3 text-3xl sm:text-5xl md:text-7xl leading-[.9] break-words ${light ? "text-card-light-foreground" : ""}`}>{title}</h2>
      </div>
      {sub ? (
        <p className={`max-w-sm text-sm sm:text-base leading-relaxed ${light ? "text-card-light-foreground/75" : "text-muted-foreground"}`}>
          {sub}
        </p>
      ) : null}
      {action}
    </div>
  );
}

export function BoutPhotoArea({ bout, tall = false }: { bout: Bout; tall?: boolean }) {
  return (
    <div className={`card-photo relative flex items-end justify-center border-b border-card-light-foreground/10 ${tall ? "h-64 sm:h-80 md:h-96" : "h-56 sm:h-64 md:h-72"}`}>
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
    <article className={`group flex flex-col overflow-hidden border border-card-light-foreground/15 bg-white text-card-light-foreground shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)] ${className}`}>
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

export function AthleteCard({ athlete, light = false }: { athlete: Athlete; light?: boolean }) {
  return (
    <Link
      href={`/athletes/${athlete.slug}`}
      className={`group block overflow-hidden transition-all duration-300 hover:-translate-y-1.5 focus-visible:outline-championship ${
        light
          ? "border border-card-light-foreground/15 bg-white shadow-md hover:border-championship/70 hover:shadow-[0_16px_32px_rgba(217,163,35,0.2)]"
          : "border border-border bg-surface-raised hover:border-championship/60 hover:shadow-[0_16px_32px_rgba(217,163,35,0.18)]"
      }`}
    >
      <div className={`relative h-72 sm:h-80 md:h-[22rem] overflow-hidden ${light ? "bg-card-light" : "bg-card"}`}>
        <span
          aria-hidden
          className={`pointer-events-none select-none absolute inset-x-0 top-0 overflow-hidden whitespace-nowrap text-center font-display text-[5.5rem] sm:text-[6.5rem] md:text-[7.4rem] font-black uppercase leading-[.78] transition-all duration-500 ${
            light
              ? "text-card-light-foreground/[0.06] group-hover:text-card-light-foreground/[0.12]"
              : "text-foreground/[0.07] group-hover:text-foreground/[0.12]"
          }`}
        >
          {athlete.name}
        </span>
        <span
          className={`absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-black transition-colors duration-300 group-hover:border-championship group-hover:text-championship ${
            light
              ? "border border-card-light-foreground/20 bg-white text-card-light-foreground"
              : "border border-foreground/15 bg-surface-deep text-foreground"
          }`}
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
      <div
        className={`athlete-name-cut relative z-10 -mt-7 px-4 pb-6 pt-11 sm:pt-12 text-center transition-colors duration-300 ${
          light
            ? "bg-white group-hover:bg-card-light"
            : "bg-background group-hover:bg-surface-deep"
        }`}
      >
        <h3
          className={`text-2xl sm:text-3xl leading-none break-words transition-colors duration-300 group-hover:text-championship ${
            light ? "text-card-light-foreground" : ""
          }`}
        >
          {athlete.name}
        </h3>
        <p
          className={`mt-1.5 sm:mt-2 text-[10px] font-black uppercase tracking-[0.22em] ${
            light ? "text-card-light-foreground/60" : "text-muted-foreground"
          }`}
        >
          &ldquo;{athlete.nickname}&rdquo;
        </p>
      </div>
      <div
        className={`flex items-center justify-between gap-2 border-t px-4 sm:px-5 py-4 sm:py-5 text-[10px] font-black uppercase tracking-wider ${
          light
            ? "border-card-light-foreground/15 text-card-light-foreground/75"
            : "border-border text-foreground/65"
        }`}
      >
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

export function PartnersBlock({ light = false }: { light?: boolean }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <article className="partner-cut-left flex flex-col bg-primary shadow-lg">
        <div className="flex flex-1 items-center px-6 py-10 sm:px-8 sm:py-14 md:px-14">
          <h3 className="max-w-md text-3xl sm:text-5xl md:text-6xl leading-[.92] text-primary-foreground break-words">
            Trusted by champions of the fight game
          </h3>
        </div>
        <div className={`px-6 py-6 sm:px-8 sm:py-8 md:px-14 ${light ? "bg-white text-card-light-foreground border-t border-primary-foreground/20" : "bg-card-light text-card-light-foreground"}`}>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-7">
            {partners.slice(0, 5).map((p) => (
              <PartnerLogo key={p.name} {...p} />
            ))}
          </div>
        </div>
      </article>
      <article className={`partner-cut-right flex flex-col ${light ? "bg-white text-card-light-foreground shadow-md" : "bg-surface-deep"}`}>
        <div className={`py-6 pl-12 pr-6 sm:py-8 sm:pl-24 sm:pr-8 md:pl-36 md:pr-12 lg:pl-40 lg:pr-14 ${light ? "border-b border-card-light-foreground/10 bg-card-light/70 text-card-light-foreground/85" : "bg-foreground/[0.12] text-foreground/85"}`}>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-7">
            {partners.slice(4, 8).map((p) => (
              <PartnerLogo key={p.name} {...p} />
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col justify-center px-6 py-10 sm:px-8 sm:py-14 md:px-14">
          <h3 className={`max-w-md text-3xl sm:text-5xl md:text-6xl leading-[.92] break-words ${light ? "text-card-light-foreground" : ""}`}>Our partners</h3>
          <p className={`mt-4 sm:mt-6 max-w-md leading-relaxed text-sm sm:text-base ${light ? "text-card-light-foreground/75" : "text-muted-foreground"}`}>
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

// Exact ripped paper tear contour extracted directly from reference image
const FOOTER_TORN_PATH =
  "M0,0 L0,51 L0,51 L2,52 L4,53 L6,53 L8,53 L10,53 L12,53 L14,53 L16,53 L18,53 L20,53 L22,51 L24,49 L26,50 L28,51 L30,51 L32,51 L34,51 L36,51 L38,51 L40,51 L42,50 L44,49 L46,48 L48,47 L50,44 L52,42 L54,45 L56,47 L58,47 L60,47 L62,47 L64,47 L66,47 L68,47 L70,47 L72,47 L74,46 L76,45 L78,46 L80,47 L82,47 L84,47 L86,47 L88,47 L90,47 L92,47 L94,47 L96,47 L98,47 L100,47 L102,46 L104,45 L106,45 L108,45 L110,45 L112,45 L114,45 L116,45 L118,45 L120,45 L122,45 L124,45 L126,45 L128,45 L130,45 L132,45 L134,45 L136,45 L138,47 L140,49 L142,50 L144,51 L146,51 L148,51 L150,51 L152,51 L154,51 L156,51 L158,50 L160,49 L162,50 L164,51 L166,50 L168,49 L170,48 L172,47 L174,47 L176,47 L178,47 L180,47 L182,46 L184,45 L186,45 L188,45 L190,45 L192,45 L194,47 L196,49 L198,49 L200,49 L202,49 L204,49 L206,48 L208,47 L210,47 L212,47 L214,48 L216,49 L218,49 L220,49 L222,49 L224,49 L226,49 L228,49 L230,49 L232,49 L234,49 L236,49 L238,48 L240,47 L242,47 L244,47 L246,47 L248,47 L250,47 L252,47 L254,47 L256,47 L258,48 L260,49 L262,50 L264,51 L266,51 L268,51 L270,51 L272,51 L274,51 L276,51 L278,51 L280,51 L282,51 L284,51 L286,51 L288,51 L290,49 L292,47 L294,49 L296,51 L298,52 L300,53 L302,53 L304,53 L306,52 L308,51 L310,52 L312,53 L314,53 L316,53 L318,52 L320,51 L322,51 L324,51 L326,51 L328,51 L330,52 L332,53 L334,53 L336,53 L338,53 L340,53 L342,52 L344,51 L346,50 L348,49 L350,49 L352,49 L354,50 L356,51 L358,51 L360,51 L362,49 L364,46 L366,45 L368,45 L370,45 L372,45 L374,47 L376,49 L378,50 L380,51 L382,51 L384,51 L386,51 L388,51 L390,51 L392,51 L394,51 L396,51 L398,51 L400,51 L402,51 L404,51 L406,51 L408,51 L410,51 L412,51 L414,51 L416,51 L418,51 L420,51 L422,50 L424,49 L426,49 L428,49 L430,50 L432,51 L434,51 L436,51 L438,51 L440,51 L442,51 L444,51 L446,51 L448,51 L450,51 L452,51 L454,51 L456,51 L458,52 L460,53 L462,53 L464,53 L466,53 L468,53 L470,52 L472,51 L474,51 L476,51 L478,50 L480,49 L482,50 L484,51 L486,51 L488,51 L490,50 L492,49 L494,49 L496,49 L498,49 L500,49 L502,49 L504,49 L506,49 L508,49 L510,49 L512,49 L514,48 L516,47 L518,48 L520,49 L522,50 L524,51 L526,51 L528,51 L530,51 L532,51 L534,51 L536,51 L538,51 L540,51 L542,51 L544,51 L546,52 L548,53 L550,52 L552,50 L554,49 L556,49 L558,49 L560,48 L562,48 L564,49 L566,49 L568,49 L570,50 L572,51 L574,51 L576,50 L578,49 L580,49 L582,49 L584,49 L586,49 L588,49 L590,48 L592,46 L594,46 L596,47 L598,47 L600,47 L602,47 L604,47 L606,47 L608,47 L610,48 L612,49 L614,50 L616,51 L618,52 L620,53 L622,53 L624,52 L626,51 L628,51 L630,51 L632,51 L634,52 L636,53 L638,53 L640,52 L642,52 L644,53 L646,53 L648,53 L650,53 L652,53 L654,53 L656,53 L658,53 L660,53 L662,53 L664,52 L666,51 L668,51 L670,51 L672,51 L674,51 L676,50 L678,50 L680,51 L682,51 L684,51 L686,51 L688,51 L690,51 L692,51 L694,52 L696,53 L698,53 L700,53 L702,52 L704,50 L706,49 L708,49 L710,49 L712,48 L714,48 L716,49 L718,49 L720,49 L722,49 L724,48 L726,47 L728,47 L730,47 L732,47 L734,47 L736,47 L738,47 L740,47 L742,48 L744,49 L746,50 L748,51 L750,51 L752,50 L754,49 L756,49 L758,50 L760,51 L762,51 L764,51 L766,51 L768,51 L770,51 L772,51 L774,51 L776,51 L778,51 L780,51 L782,51 L784,50 L786,49 L788,49 L790,49 L792,49 L794,49 L796,49 L798,49 L800,48 L802,47 L804,47 L806,47 L808,47 L810,47 L812,47 L814,47 L816,46 L818,46 L820,47 L822,47 L824,47 L826,47 L828,47 L830,47 L832,47 L834,47 L836,47 L838,47 L840,47 L842,47 L844,46 L846,45 L848,44 L850,42 L852,38 L854,35 L856,35 L858,35 L860,35 L862,35 L864,35 L866,35 L868,36 L870,37 L872,37 L874,37 L876,37 L878,37 L880,37 L882,37 L884,38 L886,41 L888,46 L890,49 L892,49 L894,49 L896,49 L898,49 L900,49 L902,49 L904,48 L906,47 L908,46 L910,45 L912,46 L914,47 L916,47 L918,47 L920,48 L922,49 L924,49 L926,49 L928,49 L930,51 L932,56 L934,59 L936,59 L938,59 L940,59 L942,59 L944,59 L946,59 L948,58 L950,57 L952,58 L954,59 L956,59 L958,59 L960,58 L962,57 L964,57 L966,57 L968,55 L970,53 L972,53 L974,53 L976,53 L978,53 L980,53 L982,53 L984,53 L986,53 L988,53 L990,53 L992,53 L994,53 L996,53 L998,53 L1000,53 L1002,53 L1004,53 L1006,53 L1008,53 L1010,53 L1012,52 L1014,51 L1016,50 L1018,49 L1020,47 L1022,45 L1024,44 L1024,0 Z";

export function FooterTornEdge({ className = "" }: { className?: string } = {}) {
  return (
    <div
      className={`pointer-events-none absolute left-0 right-0 top-0 z-20 overflow-hidden leading-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 1024 64"
        fill="currentColor"
        preserveAspectRatio="none"
        className="h-7 w-full text-card-light sm:h-11 md:h-14 lg:h-16"
        aria-hidden="true"
      >
        <path d={FOOTER_TORN_PATH} />
      </svg>
    </div>
  );
}

export function SiteFooter() {
  const cls = "text-[11px] font-bold uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary";
  return (
    <footer className="relative overflow-hidden bg-surface-deep">
      {/* Paper tear transition seamlessly blending with white sections above */}
      <FooterTornEdge />
      <div aria-hidden className="footer-dots absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 pt-20 sm:pt-24 md:pt-28 lg:px-8">
        <div className="grid gap-12 pb-16 md:grid-cols-2 md:pb-24 lg:grid-cols-[1.3fr_.7fr_.7fr_1.1fr]">
          <div>
            <Brand />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Battle For Champions brings Mauritius&rsquo; fighters, martial artists, teams and fans together for a true celebration of combat sports.
            </p>
          </div>
          {/* Explore & More sit side-by-side on mobile to save vertical space */}
          <div className="grid grid-cols-2 gap-8 md:contents">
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
          </div>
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
          <div className="flex flex-col items-center gap-1.5 text-center md:items-start md:text-left">
            <p className="text-xs text-muted-foreground">© Copyright 2026 Battle For Champions. All rights reserved</p>
            <p className="text-xs text-muted-foreground">
              Designed &amp; Developed by{" "}
              <a
                href="https://manoharkale.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-foreground transition-colors hover:text-primary underline decoration-primary/40 underline-offset-4"
              >
                Manohar Kale
              </a>
            </p>
          </div>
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
  id,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}) {
  return (
    <section id={id} className={`py-12 sm:py-16 md:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={delay}>{children}</ScrollReveal>
      </div>
    </section>
  );
}
