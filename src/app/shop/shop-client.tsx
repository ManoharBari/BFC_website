"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  CheckCircle2,
  Lock,
  Package,
  ShieldCheck,
  Truck,
  Sparkles,
  ArrowRight,
  Flame,
  Clock,
  Shirt,
  ShoppingBag,
} from "lucide-react";
import { ScrollReveal } from "@/components/bfc/site";
import { images } from "@/lib/bfc-data";

// Exact ripped paper tear SVG contour matching design system
const BOT_TORN_PATH =
  "M0,26 L0,15 L4,16 L8,16 L12,16 L16,16 L20,16 L24,14 L28,15 L32,15 L36,15 L40,15 L44,14 L48,13 L52,10 L56,13 L60,13 L64,13 L68,13 L72,13 L76,12 L80,13 L84,13 L88,13 L92,13 L96,13 L100,13 L104,12 L108,12 L112,12 L116,12 L120,12 L124,12 L128,12 L132,12 L136,12 L140,14 L144,15 L148,15 L152,15 L156,15 L160,14 L164,15 L168,14 L172,13 L176,13 L180,13 L184,12 L188,12 L192,12 L196,14 L200,14 L204,14 L208,13 L212,13 L216,14 L220,14 L224,14 L228,14 L232,14 L236,14 L240,13 L244,13 L248,13 L252,13 L256,13 L260,14 L264,15 L268,15 L272,15 L276,15 L280,15 L284,15 L288,15 L292,13 L296,15 L300,16 L304,16 L308,15 L312,16 L316,16 L320,15 L324,15 L328,15 L332,16 L336,16 L340,16 L344,15 L348,14 L352,14 L356,15 L360,15 L364,12 L368,12 L372,12 L376,14 L380,15 L384,15 L388,15 L392,15 L396,15 L400,15 L404,15 L408,15 L412,15 L416,15 L420,15 L424,14 L428,14 L432,15 L436,15 L440,15 L444,15 L448,15 L452,15 L456,15 L460,16 L464,16 L468,16 L472,15 L476,15 L480,14 L484,15 L488,15 L492,14 L496,14 L500,14 L504,14 L508,14 L512,14 L516,13 L520,14 L524,15 L528,15 L532,15 L536,15 L540,15 L544,15 L548,16 L552,14 L556,14 L560,13 L564,14 L568,14 L572,15 L576,14 L580,14 L584,14 L588,14 L592,12 L596,13 L600,13 L604,13 L608,13 L612,14 L616,15 L620,16 L624,15 L628,15 L632,15 L636,16 L640,15 L644,16 L648,16 L652,16 L656,16 L660,16 L664,15 L668,15 L672,15 L676,14 L680,15 L684,15 L688,15 L692,15 L696,16 L700,16 L704,14 L708,14 L712,13 L716,14 L720,14 L724,13 L728,13 L732,13 L736,13 L740,13 L744,14 L748,15 L752,14 L756,14 L760,15 L764,15 L768,15 L772,15 L776,15 L780,15 L784,14 L788,14 L792,14 L796,14 L800,13 L804,13 L808,13 L812,13 L816,12 L820,13 L824,13 L828,13 L832,13 L836,13 L840,13 L844,12 L848,11 L852,7 L856,7 L860,7 L864,7 L868,8 L872,8 L876,8 L880,8 L884,9 L888,14 L892,14 L896,14 L900,14 L904,13 L908,12 L912,13 L916,13 L920,14 L924,14 L928,14 L932,19 L936,19 L940,19 L944,19 L948,18 L952,19 L956,19 L960,18 L964,18 L968,16 L972,16 L976,16 L980,16 L984,16 L988,16 L992,16 L996,16 L1000,16 L1004,16 L1008,16 L1012,15 L1016,14 L1020,12 L1024,11 L1024,26 Z";

interface SneakPeekItem {
  id: string;
  name: string;
  category: string;
  badge: string;
  description: string;
  specs: string;
  image: string;
}

const SNEAK_PEEK_ITEMS: SneakPeekItem[] = [
  {
    id: "walkout-tee",
    name: "BFC 2026 Official Walkout Tee",
    category: "Fight Wear",
    badge: "Drop 01 Exclusive",
    description: "Heavyweight 240 GSM combed cotton. Athletic tailored cut with distressed championship back typography.",
    specs: "Sizes: S · M · L · XL · XXL",
    image: images.newsImage1,
  },
  {
    id: "pro-rashguard",
    name: "Hexagon Armor Compression Rashguard",
    category: "Rashguards",
    badge: "MBJJF / IBJJF Legal",
    description: "Thermal-regulating 4-way stretch fabric with silicone anti-slip waistband and sublimated ink that never cracks.",
    specs: "Sizes: S · M · L · XL",
    image: images.trainingImage,
  },
  {
    id: "combat-shorts",
    name: "Apex Hybrid Fight Shorts",
    category: "Fight Wear",
    badge: "Octagon Spec",
    description: "Ultra-light ripstop shell with reinforced high side slits for maximum kick mobility and grappling freedom.",
    specs: "Sizes: 30 · 32 · 34 · 36",
    image: images.actionImage,
  },
  {
    id: "arena-hoodie",
    name: "BFC Heavyweight Arena Hoodie",
    category: "Hoodies",
    badge: "Championship Line",
    description: "380 GSM fleece interior with metallic embroidered chest crest and double-lined cross-over hood.",
    specs: "Sizes: M · L · XL · XXL",
    image: images.heroImage,
  },
  {
    id: "fight-gloves",
    name: "BFC Official Fight Gloves (4oz)",
    category: "Headwear & Gear",
    badge: "Sanctioned Model",
    description: "Genuine leather battle gloves with multi-layer EVA foam knuckle protection and dual-wrap wrist support.",
    specs: "Sizes: M · L · XL",
    image: images.fighter1,
  },
  {
    id: "snapback-cap",
    name: "BFC 3D Embroidered Snapback",
    category: "Headwear & Gear",
    badge: "Arena Classic",
    description: "Structured 6-panel flat-brim cap with 3D raised BFC lettering and sweat-wicking internal headband.",
    specs: "One Size Fits All",
    image: images.newsImage2,
  },
];

const ROADMAP_STEPS = [
  {
    phase: "Phase 01",
    title: "Fabric Lab & Tailoring",
    desc: "Premium combed cottons & 4-way ripstop flex panels engineered for combat.",
    status: "Completed",
    isDone: true,
  },
  {
    phase: "Phase 02",
    title: "Athlete Wear-Testing",
    desc: "BFC champion roster fighters test gear under live cage sparring conditions.",
    status: "In Progress",
    isActive: true,
  },
  {
    phase: "Phase 03",
    title: "VIP Early Access Drop",
    desc: "Subscribers receive private 24h head start and launch discount code.",
    status: "Coming Soon",
  },
  {
    phase: "Phase 04",
    title: "Phoenix Arena Pop-Up",
    desc: "Official arena merchandise booth open on fight night at Phoenix Gymnasium.",
    status: "Fight Night",
  },
];

const STORE_VALUES = [
  {
    icon: <Truck className="h-6 w-6 text-primary" />,
    title: "Islandwide Delivery",
    desc: "Fast 48-hour door delivery across all districts in Mauritius with tracked courier.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-primary" />,
    title: "Authentic Arena Gear",
    desc: "Competition-grade materials and sanction-compliant gear built to withstand live cage wars.",
  },
  {
    icon: <Package className="h-6 w-6 text-primary" />,
    title: "Arena Pick-Up Available",
    desc: "Order ahead and grab your gear directly at the BFC merchandise booth during fight nights.",
  },
  {
    icon: <Flame className="h-6 w-6 text-primary" />,
    title: "Limited Edition Runs",
    desc: "Exclusive tournament batches with numbered certification cards that will not be restocked.",
  },
];

export function ShopClient() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <div className="relative bg-background text-foreground">
      {/* ────────────────────────────────────────────────────────── */}
      {/* 1. CINEMATIC HERO SECTION (EXACT ABOUT / OTHER PAGES STYLE) */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[46vh] sm:min-h-[52vh] flex flex-col justify-end overflow-hidden bg-black pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/bfc-cage-arena.jpg"
            alt="BFC Octagon Arena"
            className="h-full w-full object-cover object-center opacity-35 filter brightness-75 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.18)_0%,transparent_70%)] pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <ScrollReveal>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 bg-primary/20 border border-primary/50 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-primary">
                <Clock className="h-3 w-3" /> Official Merch Launch
              </span>
            </div>
            <h1 className="font-display text-4xl xs:text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight text-white leading-none">
              Shop <span className="sr-only">— Official BFC Fight Merchandise Mauritius</span>
            </h1>
          </ScrollReveal>

          <div className="text-[11px] font-black uppercase tracking-widest text-foreground/50 pb-2">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>{" "}
            / <span className="text-foreground/75">Pages</span> /{" "}
            <span className="text-primary font-black">Shop</span>
          </div>
        </div>

        {/* Signature Ripped Paper Tear Transition to Light Section */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 overflow-hidden leading-none select-none">
          <svg
            viewBox="0 0 1024 26"
            fill="currentColor"
            preserveAspectRatio="none"
            className="h-7 sm:h-11 md:h-14 lg:h-16 w-full text-card-light"
            aria-hidden="true"
          >
            <path d={BOT_TORN_PATH} />
          </svg>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 2. COMING SOON HERO BANNER & VIP ACCESS FORM                */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pt-12 sm:pt-20 pb-16 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            {/* Split Grid: Left Headline & Notify / Right Visual Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column (7 cols) */}
              <div className="lg:col-span-7">
                {/* Red Triangle Header Badge */}
                <div className="flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="inline-block h-0 w-0 border-b-[7px] border-b-primary border-l-[4.5px] border-l-transparent border-r-[4.5px] border-r-transparent"
                  />
                  <p className="text-[11px] font-black uppercase tracking-[0.25em] text-primary">
                    Drop 01 · Coming Soon
                  </p>
                </div>

                <h2 className="mt-2 font-display text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-card-light-foreground leading-[0.95]">
                  The Official BFC Store Is Coming Soon
                </h2>

                <p className="mt-4 sm:mt-6 text-sm sm:text-base leading-relaxed text-card-light-foreground/75">
                  We are finalizing the inaugural <strong>Drop 01 Championship Collection</strong> — tournament walkout apparel, IBJJF/MBJJF-approved compression rashguards, ripstop hybrid fight shorts, and collector accessories tested by Mauritius&rsquo; top combat fighters.
                </p>

                {/* VIP Notify Email Box */}
                <div className="mt-8 border border-card-light-foreground/15 bg-white p-6 sm:p-8 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-card-light-foreground">
                    <Bell className="h-4 w-4 text-primary" />
                    <span>Get VIP Drop Notification & 15% Launch Code</span>
                  </div>

                  {submitted ? (
                    <div className="mt-4 flex items-center gap-3 bg-primary/10 border border-primary/30 p-4 text-xs font-bold text-card-light-foreground">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                      <div>
                        <p className="uppercase text-primary font-black">You are on the VIP Drop List!</p>
                        <p className="text-card-light-foreground/70 mt-0.5">
                          We will email you private 24-hour early access and your 15% discount code the moment Drop 01 unlocks.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="mt-4 flex flex-col sm:flex-row gap-2">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address..."
                        className="h-12 flex-1 border border-card-light-foreground/20 bg-card-light/40 px-4 text-xs font-medium text-card-light-foreground placeholder:text-card-light-foreground/40 focus:border-primary focus:bg-white focus:outline-none transition-all"
                      />
                      <button
                        type="submit"
                        className="subscribe-cut inline-flex h-12 items-center justify-center gap-2 bg-primary px-8 text-xs font-black uppercase tracking-wider text-white shadow-[0_0_20px_rgba(239,68,68,0.35)] transition-all duration-300 hover:bg-primary-strong hover:scale-[1.02] cursor-pointer"
                      >
                        Notify Me
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </form>
                  )}

                  <p className="mt-3 text-[11px] text-card-light-foreground/50">
                    No spam. You will only receive official drop announcements and exclusive subscriber fight gear perks.
                  </p>
                </div>
              </div>

              {/* Right Column (5 cols): Visual Showcase Card */}
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden bg-white border border-card-light-foreground/15 p-2 shadow-md">
                  <div className="relative aspect-[4/5] overflow-hidden bg-black">
                    <img
                      src="/assets/bfc-training.jpg"
                      alt="BFC Fight Gear Preview"
                      className="h-full w-full object-cover filter contrast-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                    {/* Watermark Label */}
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 bg-black/80 backdrop-blur-xs border border-white/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white">
                        <Lock className="h-3 w-3 text-primary" /> Drop 01 Vault
                      </span>
                    </div>

                    {/* Bottom Info Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                        Competition Ready
                      </p>
                      <h3 className="font-display text-2xl font-black uppercase leading-tight mt-1">
                        Engineered for the Octagon
                      </h3>
                      <p className="mt-1 text-xs text-white/70 line-clamp-2">
                        Crafted to meet ISKA and international mixed martial arts sanctioning guidelines.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* ────────────────────────────────────────────────────────── */}
          {/* PRODUCTION TIMELINE / ROADMAP                               */}
          {/* ────────────────────────────────────────────────────────── */}
          <div className="mt-16 sm:mt-24 pt-12 sm:pt-16 border-t border-card-light-foreground/10">
            <ScrollReveal>
              <div className="text-center mb-10 sm:mb-12">
                <p className="flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
                  <span
                    aria-hidden="true"
                    className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
                  />
                  Release Schedule
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-4xl font-black uppercase tracking-tight text-card-light-foreground">
                  Drop 01 Production Roadmap
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {ROADMAP_STEPS.map((step, idx) => (
                  <div
                    key={step.phase}
                    className={`p-6 border flex flex-col justify-between transition-all duration-300 ${
                      step.isActive
                        ? "bg-white border-primary shadow-fight"
                        : step.isDone
                        ? "bg-white border-card-light-foreground/20"
                        : "bg-card-light border-card-light-foreground/10 opacity-80"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-black uppercase tracking-widest text-card-light-foreground/50">
                          {step.phase}
                        </span>
                        <span
                          className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 ${
                            step.isDone
                              ? "bg-emerald-500/10 text-emerald-700 border border-emerald-500/30"
                              : step.isActive
                              ? "bg-primary text-white"
                              : "bg-card-light-foreground/10 text-card-light-foreground/60"
                          }`}
                        >
                          {step.status}
                        </span>
                      </div>
                      <h4 className="mt-3 font-display text-lg font-bold uppercase text-card-light-foreground">
                        {step.title}
                      </h4>
                      <p className="mt-2 text-xs text-card-light-foreground/70 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-primary">
                      <span>Step 0{idx + 1}</span>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 3. SNEAK PEEK PRODUCT CARDS (MATCHING ATHLETES / FIGHT CARD)*/}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pt-4 pb-16 sm:pb-24 border-t border-card-light-foreground/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14">
              <div>
                <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
                  <span
                    aria-hidden="true"
                    className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
                  />
                  Sneak Peek
                </p>
                <h3 className="mt-2 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-card-light-foreground">
                  Coming In Drop 01
                </h3>
              </div>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-card-light-foreground/60 max-w-xs">
                Official items locked until launch day. VIP list members get first access.
              </p>
            </div>

            {/* Grid of Preview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {SNEAK_PEEK_ITEMS.map((item, idx) => (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden bg-white border border-card-light-foreground/15 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-primary/50"
                >
                  {/* Image Frame with Locked Overlay */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-black/90">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="bg-primary px-2.5 py-0.5 text-[9px] font-black uppercase tracking-widest text-white shadow-xs">
                        {item.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 bg-black/85 backdrop-blur-xs border border-white/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                        <Lock className="h-2.5 w-2.5 text-primary" /> LOCKED
                      </span>
                    </div>

                    {/* Bottom Specs */}
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary">
                        {item.category}
                      </span>
                      <p className="text-[11px] font-semibold text-white/80">{item.specs}</p>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 bg-white">
                    <div>
                      <h4 className="font-display text-lg sm:text-xl font-bold uppercase leading-tight text-card-light-foreground group-hover:text-primary transition-colors">
                        {item.name}
                      </h4>
                      <p className="mt-2 text-xs text-card-light-foreground/75 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-card-light-foreground/10 flex items-center justify-between">
                      <span className="text-[11px] font-black uppercase tracking-widest text-card-light-foreground/50">
                        Price: <span className="font-mono text-card-light-foreground/70">TBA on Drop</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-primary">
                        <span>VIP Exclusive</span>
                        <Sparkles className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ────────────────────────────────────────────────────────── */}
      {/* 4. STORE STANDARDS & VALUES (MATCHING ABOUT / PARTNERS)     */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pt-6 pb-24 sm:pb-36 border-t border-card-light-foreground/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-10 sm:mb-14">
              <p className="flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-primary">
                <span
                  aria-hidden="true"
                  className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
                />
                Standards
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-card-light-foreground">
                Official BFC Store Standards
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STORE_VALUES.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-card-light-foreground/15 p-6 flex flex-col justify-between shadow-2xs hover:border-primary/50 transition-colors"
                >
                  <div>
                    <div className="h-12 w-12 flex items-center justify-center bg-card-light border border-card-light-foreground/15 mb-4">
                      {item.icon}
                    </div>
                    <h4 className="font-display text-base sm:text-lg font-bold uppercase text-card-light-foreground">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs text-card-light-foreground/70 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Callout: Explore Fighters & Events */}
            <div className="mt-16 sm:mt-20 border border-card-light-foreground/15 bg-white p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xs">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-primary">
                  WHILE YOU WAIT FOR THE MERCH DROP
                </span>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-black uppercase text-card-light-foreground">
                  Explore Mauritius&rsquo; Top Combat Fighters & Bouts
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-card-light-foreground/70 max-w-xl">
                  Check out athlete profiles, upcoming championship fight cards, and live tournament results.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/athletes"
                  className="subscribe-cut inline-flex h-11 items-center gap-2 bg-primary px-6 text-xs font-black uppercase tracking-wider text-white hover:bg-primary-strong transition-colors"
                >
                  View Athletes <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/fight-card"
                  className="inline-flex h-11 items-center gap-2 border border-card-light-foreground/20 bg-white px-6 text-xs font-black uppercase tracking-wider text-card-light-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  Fight Card
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
