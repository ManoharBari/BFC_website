import type { Metadata } from "next";
import { Trophy } from "lucide-react";
import { PageHero, Section } from "@/components/bfc/site";
import { rankingsHistory } from "@/lib/bfc-data";

export const metadata: Metadata = {
  title: "Rankings History",
  description:
    "Every BFC champion by edition and division — the Battle For Champions rankings archive.",
  openGraph: {
    title: "Rankings History | Battle For Champions",
    description:
      "Every BFC champion by edition and division — the Battle For Champions rankings archive.",
  },
};

export default function RankingsHistoryPage() {
  return (
    <>
      <PageHero
        label="Archive"
        title="Rankings history"
        sub="Champions crowned at every edition of Battle For Champions."
      />
      <Section>
        <div className="space-y-8">
          {rankingsHistory.map((e) => (
            <div
              key={e.edition}
              className="grid gap-6 border-l-2 border-primary pl-6 md:grid-cols-[.4fr_1fr] md:pl-10"
            >
              <div>
                <h2 className="text-5xl">{e.edition}</h2>
                <p className="mt-1 text-xs font-black uppercase text-muted-foreground">{e.date}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {e.champions.map(([d, n]) => (
                  <div key={d} className="border border-border bg-surface-raised p-5">
                    <Trophy className="h-5 w-5 text-championship" />
                    <p className="mt-4 text-[10px] font-black uppercase tracking-wider text-muted-foreground">{d}</p>
                    <p className="mt-1 font-display text-2xl font-black uppercase">{n}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
