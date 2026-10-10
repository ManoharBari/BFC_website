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
        <div className="space-y-8 sm:space-y-12">
          {rankingsHistory.map((e) => (
            <div
              key={e.edition}
              className="grid gap-6 border-l-2 border-primary pl-4 sm:pl-6 md:grid-cols-[.4fr_1fr] md:pl-10"
            >
              <div>
                <h2 className="text-3xl sm:text-5xl break-words">{e.edition}</h2>
                <p className="mt-1 text-xs font-black uppercase tracking-wider text-muted-foreground">{e.date}</p>
              </div>
              <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {e.champions.map(([d, n]) => (
                  <div key={d} className="border border-border bg-surface-raised p-4 sm:p-5 shadow-sm">
                    <Trophy className="h-5 w-5 text-championship" />
                    <p className="mt-3 sm:mt-4 text-[10px] font-black uppercase tracking-wider text-muted-foreground">{d}</p>
                    <p className="mt-1 font-display text-xl sm:text-2xl font-black uppercase break-words">{n}</p>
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
