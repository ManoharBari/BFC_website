"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/bfc/site";

// Exact torn paper edge SVG matching design system
const BOT_TORN_PATH =
  "M0,26 L0,15 L4,16 L8,16 L12,16 L16,16 L20,16 L24,14 L28,15 L32,15 L36,15 L40,15 L44,14 L48,13 L52,10 L56,13 L60,13 L64,13 L68,13 L72,13 L76,12 L80,13 L84,13 L88,13 L92,13 L96,13 L100,13 L104,12 L108,12 L112,12 L116,12 L120,12 L124,12 L128,12 L132,12 L136,12 L140,14 L144,15 L148,15 L152,15 L156,15 L160,14 L164,15 L168,14 L172,13 L176,13 L180,13 L184,12 L188,12 L192,12 L196,14 L200,14 L204,14 L208,13 L212,13 L216,14 L220,14 L224,14 L228,14 L232,14 L236,14 L240,13 L244,13 L248,13 L252,13 L256,13 L260,14 L264,15 L268,15 L272,15 L276,15 L280,15 L284,15 L288,15 L292,13 L296,15 L300,16 L304,16 L308,15 L312,16 L316,16 L320,15 L324,15 L328,15 L332,16 L336,16 L340,16 L344,15 L348,14 L352,14 L356,15 L360,15 L364,12 L368,12 L372,12 L376,14 L380,15 L384,15 L388,15 L392,15 L396,15 L400,15 L404,15 L408,15 L412,15 L416,15 L420,15 L424,14 L428,14 L432,15 L436,15 L440,15 L444,15 L448,15 L452,15 L456,15 L460,16 L464,16 L468,16 L472,15 L476,15 L480,14 L484,15 L488,15 L492,14 L496,14 L500,14 L504,14 L508,14 L512,14 L516,13 L520,14 L524,15 L528,15 L532,15 L536,15 L540,15 L544,15 L548,16 L552,14 L556,14 L560,13 L564,14 L568,14 L572,15 L576,14 L580,14 L584,14 L588,14 L592,12 L596,13 L600,13 L604,13 L608,13 L612,14 L616,15 L620,16 L624,15 L628,15 L632,15 L636,16 L640,15 L644,16 L648,16 L652,16 L656,16 L660,16 L664,15 L668,15 L672,15 L676,14 L680,15 L684,15 L688,15 L692,15 L696,16 L700,16 L704,14 L708,14 L712,13 L716,14 L720,14 L724,13 L728,13 L732,13 L736,13 L740,13 L744,14 L748,15 L752,14 L756,14 L760,15 L764,15 L768,15 L772,15 L776,15 L780,15 L784,14 L788,14 L792,14 L796,14 L800,13 L804,13 L808,13 L812,13 L816,12 L820,13 L824,13 L828,13 L832,13 L836,13 L840,13 L844,12 L848,11 L852,7 L856,7 L860,7 L864,7 L868,8 L872,8 L876,8 L880,8 L884,9 L888,14 L892,14 L896,14 L900,14 L904,13 L908,12 L912,13 L916,13 L920,14 L924,14 L928,14 L932,19 L936,19 L940,19 L944,19 L948,18 L952,19 L956,19 L960,18 L964,18 L968,16 L972,16 L976,16 L980,16 L984,16 L988,16 L992,16 L996,16 L1000,16 L1004,16 L1008,16 L1012,15 L1016,14 L1020,12 L1024,11 L1024,26 Z";

export function ContactClient() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    businessName: "",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputCls =
    "h-12 w-full border border-card-light-foreground/15 bg-white px-4 text-xs font-semibold text-card-light-foreground placeholder:text-card-light-foreground/40 focus:border-primary focus:outline-none transition-colors shadow-2xs";

  return (
    <div className="relative bg-background text-foreground">
      {/* ────────────────────────────────────────────────────────── */}
      {/* 1. CINEMATIC HERO SECTION                                   */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[46vh] sm:min-h-[52vh] flex flex-col justify-end overflow-hidden bg-black pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
        {/* Background photo & cage arena overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/bfc-cage-arena.jpg"
            alt="BFC Arena Octagon"
            className="h-full w-full object-cover object-center opacity-35 filter brightness-75 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.15)_0%,transparent_70%)] pointer-events-none" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <ScrollReveal>
            <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight text-white leading-none">
              Contact
            </h1>
          </ScrollReveal>

          {/* Breadcrumb right-aligned matching reference image */}
          <div className="text-[11px] font-black uppercase tracking-widest text-foreground/50 pb-2">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>{" "}
            / <span className="text-foreground/75">Pages</span> /{" "}
            <span className="text-primary font-black">Contact</span>
          </div>
        </div>

        {/* Bottom Torn Paper Edge Transitioning Into Light Content */}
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
      {/* 2. FORM & CONTACT DETAILS SPLIT (LIGHT THEMED)             */}
      {/* ────────────────────────────────────────────────────────── */}
      <section className="relative bg-card-light text-card-light-foreground pt-14 sm:pt-22 pb-28 sm:pb-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Column: Form Section */}
              <div className="lg:col-span-7">
                {/* Section Header with Triangle Indicator */}
                <div className="flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="inline-block h-0 w-0 border-b-[7px] border-b-primary border-l-[4.5px] border-l-transparent border-r-[4.5px] border-r-transparent"
                  />
                  <p className="text-[11px] font-black uppercase tracking-[0.25em] text-primary">
                    Contact
                  </p>
                </div>

                <h2 className="mt-2 font-display text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-card-light-foreground">
                  Have Questions? Write Us
                </h2>

                <p className="mt-2 text-xs sm:text-sm font-semibold text-card-light-foreground/60">
                  Please complete the form below. We will respond to your message as promptly as possible.
                </p>

                {submitted ? (
                  <div className="mt-8 border border-primary/30 bg-primary/10 p-6 sm:p-8 text-center shadow-sm">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-primary mb-3" />
                    <h3 className="font-display text-2xl font-black uppercase text-card-light-foreground">
                      Message Received
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm font-semibold text-card-light-foreground/75 max-w-md mx-auto">
                      Thank you for contacting Battle For Champions. Our fight promotions team will review your inquiry and follow up shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-4 sm:space-y-5">
                    {/* First & Last Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        placeholder="First Name"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className={inputCls}
                      />
                      <input
                        type="text"
                        required
                        placeholder="Last Name"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className={inputCls}
                      />
                    </div>

                    {/* Email & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="email"
                        required
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={inputCls}
                      />
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={inputCls}
                      />
                    </div>

                    {/* Business / Gym Name */}
                    <div>
                      <input
                        type="text"
                        placeholder="Business Name"
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        className={inputCls}
                      />
                    </div>

                    {/* Project / Message Details */}
                    <div>
                      <textarea
                        required
                        rows={6}
                        placeholder="Project Details"
                        value={formData.details}
                        onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                        className="w-full border border-card-light-foreground/15 bg-white p-4 text-xs font-semibold text-card-light-foreground placeholder:text-card-light-foreground/40 focus:border-primary focus:outline-none transition-colors shadow-2xs"
                      />
                    </div>

                    {/* Submit Button with Signature Angled Cut */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="subscribe-cut inline-flex h-12 items-center gap-2 bg-primary px-8 text-xs font-black uppercase tracking-wider text-white shadow-fight transition-all duration-300 hover:bg-primary-strong hover:scale-105 cursor-pointer"
                      >
                        Send Message
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Right Column: Solid Dark Contact Details Box with Angled Corner Cut */}
              <div className="lg:col-span-5">
                <div
                  className="bg-black text-white p-8 sm:p-10 md:p-12 shadow-2xl relative"
                  style={{
                    clipPath: "polygon(0 0, calc(100% - 48px) 0, 100% 48px, 100% 100%, 0 100%)",
                  }}
                >
                  <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-8 sm:mb-10">
                    Contact Details
                  </h3>

                  <div className="space-y-8 sm:space-y-10">
                    {/* Phones */}
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-primary border border-white/15">
                        <Phone className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-display text-xs font-black uppercase tracking-widest text-foreground/50">
                          PHONES
                        </p>
                        <div className="mt-1 font-display text-sm sm:text-base font-bold text-white space-y-0.5">
                          <p>+230 460 1200</p>
                          <p>+230 5250 8800</p>
                        </div>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-primary border border-white/15">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-display text-xs font-black uppercase tracking-widest text-foreground/50">
                          EMAIL
                        </p>
                        <div className="mt-1 font-display text-sm sm:text-base font-bold text-white space-y-0.5">
                          <p>support@bfc.mu</p>
                          <p>inquiry@bfc.mu</p>
                        </div>
                      </div>
                    </div>

                    {/* Address */}
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-primary border border-white/15">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-display text-xs font-black uppercase tracking-widest text-foreground/50">
                          ADDRESS
                        </p>
                        <div className="mt-1 font-display text-sm sm:text-base font-bold text-white leading-relaxed">
                          <p>Phoenix Gymnasium Arena,</p>
                          <p>Independence Avenue, Phoenix,</p>
                          <p>Mauritius</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Torn Paper Edge Transitioning Into Dark Footer */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 overflow-hidden leading-none select-none">
          <svg
            viewBox="0 0 1024 26"
            fill="currentColor"
            preserveAspectRatio="none"
            className="h-7 sm:h-11 md:h-14 lg:h-16 w-full text-surface-deep"
            aria-hidden="true"
          >
            <path d={BOT_TORN_PATH} />
          </svg>
        </div>
      </section>
    </div>
  );
}
