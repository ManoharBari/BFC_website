"use client";

import { useState } from "react";
import { Camera, Handshake, Mail, MapPin, Phone, Swords, Users } from "lucide-react";
import { PageHero, Section } from "@/components/bfc/site";

const paths = [
  { icon: Swords, title: "Athletes", action: "Register your interest" },
  { icon: Users, title: "Teams & clubs", action: "Get involved" },
  { icon: Handshake, title: "Sponsors", action: "Partner with BFC" },
  { icon: Camera, title: "Media", action: "Media enquiries" },
];

export function ContactClient() {
  const [topic, setTopic] = useState(paths[0]!.title);
  const [sent, setSent] = useState(false);
  const input =
    "h-12 w-full border border-foreground/15 bg-background px-4 text-sm focus:border-primary focus:outline-none";

  return (
    <>
      <PageHero
        label="Contact"
        title={
          <>
            Get <span className="text-primary">involved</span>
          </>
        }
        sub="Interested in competing, partnering with BFC, sponsoring an event, or joining our community?"
      />
      <Section>
        <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
          {paths.map(({ icon: I, title, action }) => (
            <button
              key={title}
              type="button"
              onClick={() => setTopic(title)}
              className={`border p-4 sm:p-6 text-left transition-colors cursor-pointer rounded-xs ${
                topic === title
                  ? "border-primary bg-primary/10"
                  : "border-border bg-surface-raised hover:border-primary/60"
              }`}
            >
              <I className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
              <h2 className="mt-3 sm:mt-5 text-xl sm:text-3xl break-words">{title}</h2>
              <p className="mt-1 text-[10px] sm:text-xs font-black uppercase tracking-wider text-muted-foreground">{action}</p>
            </button>
          ))}
        </div>
        <div className="mt-8 sm:mt-12 grid gap-8 lg:grid-cols-[1.3fr_.7fr]">
          {sent ? (
            <p className="border border-primary/50 bg-primary/10 p-8 font-display text-2xl font-black uppercase text-primary">
              Thanks — the BFC team will be in touch.
            </p>
          ) : (
            <form
              className="grid gap-4 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <input required placeholder="Full name" className={input} />
              <input required type="email" placeholder="Email" className={input} />
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className={`${input} sm:col-span-2`}
              >
                {paths.map((p) => (
                  <option key={p.title}>{p.title}</option>
                ))}
              </select>
              <textarea required placeholder="Your message" rows={6} className={`${input} h-auto py-3 sm:col-span-2`} />
              <button
                type="submit"
                className="subscribe-cut h-12 bg-primary text-xs font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary-strong sm:col-span-2"
              >
                Send message
              </button>
            </form>
          )}
          <div className="space-y-5 border border-border bg-surface-deep p-8 text-sm">
            <p className="text-xs font-black uppercase tracking-widest text-primary">Official contact</p>
            <p className="flex gap-3">
              <Mail className="h-4 w-4 text-primary" /> info@bfc.mu
            </p>
            <p className="flex gap-3">
              <Phone className="h-4 w-4 text-primary" /> +230 000 0000
            </p>
            <p className="flex gap-3">
              <MapPin className="h-4 w-4 text-primary" /> Phoenix, Mauritius
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
