import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero, PartnersBlock, Section } from "@/components/bfc/site";
import { partners } from "@/lib/bfc-data";

export const metadata: Metadata = {
  title: "Partners & Sponsors",
  description:
    "BFC partners and sponsors — MBJJF, GAMMA, event partners, sponsors and media partners.",
  openGraph: {
    title: "Partners & Sponsors | Battle For Champions",
    description:
      "BFC partners and sponsors — MBJJF, GAMMA, event partners, sponsors and media partners.",
  },
};

const groups = ["Federation", "Event partner", "Sponsor", "Media partner"];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        label="Partners & sponsors"
        title="Our partners"
        sub="BFC is proud to collaborate with organisations and partners who share our commitment to developing combat sports and supporting athletes."
      />
      <Section>
        <PartnersBlock />
      </Section>
      <Section className="border-t border-border">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {groups.map((g) => (
            <div key={g} className="border border-border bg-surface-raised p-6">
              <p className="text-xs font-black uppercase tracking-widest text-primary">{g}s</p>
              <ul className="mt-5 space-y-4">
                {partners
                  .filter((p) => p.type === g)
                  .map((p) => (
                    <li
                      key={p.name}
                      className="flex items-center gap-3 font-display text-2xl font-black uppercase"
                    >
                      <span className="text-primary">{p.icon}</span>
                      {p.name}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild variant="fight" size="fight">
            <Link href="/contact">
              Partner with BFC <ArrowRight />
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
