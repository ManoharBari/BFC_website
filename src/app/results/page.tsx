import type { Metadata } from "next";
import { PageHero, Section } from "@/components/bfc/site";
import { results } from "@/lib/bfc-data";

export const metadata: Metadata = {
  title: "Results",
  description: "Official BFC 2026 results — winners, opponents, divisions, methods and times.",
  openGraph: {
    title: "Results | Battle For Champions",
    description: "Official BFC 2026 results — winners, opponents, divisions, methods and times.",
  },
};

export default function ResultsPage() {
  return (
    <>
      <PageHero label="BFC results" title="BFC 2026 results" sub="Official outcomes, methods of victory, and times from BFC 2026." />
      <Section>
        {/* Mobile cards view */}
        <div className="grid gap-4 md:hidden">
          {results.map((r) => (
            <div key={r.winner} className="border border-border bg-surface-raised p-5 shadow-sm">
              <div className="flex items-center justify-between border-b border-border/80 pb-3">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary">{r.segment}</span>
                <span className="rounded bg-foreground/10 px-2 py-0.5 text-[10px] font-bold uppercase text-foreground/80">
                  {r.division}
                </span>
              </div>
              <div className="py-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl font-black uppercase text-foreground break-words">{r.winner}</span>
                  <span className="rounded bg-championship/20 px-2 py-0.5 text-[9px] font-black uppercase text-championship">
                    Winner
                  </span>
                </div>
                <p className="mt-1 text-xs font-bold text-muted-foreground">
                  def. <span className="text-foreground/90 uppercase">{r.loser}</span>
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-border/80 pt-3 text-[11px] font-bold text-muted-foreground">
                <span>Method: <strong className="text-foreground">{r.method}</strong></span>
                <span>Time: <strong className="text-foreground">{r.time}</strong></span>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop / Tablet table view */}
        <div className="hidden md:block overflow-x-auto rounded border border-border bg-surface-raised/30">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead>
              <tr className="border-b-2 border-primary bg-surface-deep/80 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                {["Bout", "Winner", "Opponent", "Division", "Method", "Time"].map((h) => (
                  <th key={h} className="px-5 py-4">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.map((r, i) => (
                <tr key={r.winner} className={`border-b border-border/60 transition-colors hover:bg-surface-raised/60 ${i % 2 === 0 ? "bg-surface-raised/20" : ""}`}>
                  <td className="px-5 py-4 text-xs font-black uppercase text-primary">{r.segment}</td>
                  <td className="px-5 py-4 font-display text-2xl font-black uppercase text-foreground">{r.winner}</td>
                  <td className="px-5 py-4 font-bold text-muted-foreground">{r.loser}</td>
                  <td className="px-5 py-4 text-xs font-semibold">{r.division}</td>
                  <td className="px-5 py-4 text-xs font-semibold">{r.method}</td>
                  <td className="px-5 py-4 text-xs font-semibold text-foreground/80">{r.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
