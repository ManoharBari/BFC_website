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
      <PageHero label="BFC results" title="BFC 2026 results" />
      <Section>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b-2 border-primary text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                {["Bout", "Winner", "Opponent", "Division", "Method", "Time"].map((h) => (
                  <th key={h} className="px-4 py-4">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.winner} className="border-b border-border">
                  <td className="px-4 py-5 text-xs font-black uppercase text-primary">{r.segment}</td>
                  <td className="px-4 py-5 font-display text-2xl font-black uppercase">{r.winner}</td>
                  <td className="px-4 py-5 text-muted-foreground">{r.loser}</td>
                  <td className="px-4 py-5">{r.division}</td>
                  <td className="px-4 py-5">{r.method}</td>
                  <td className="px-4 py-5">{r.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
