import type { Metadata } from "next";
import { PageHero, Section } from "@/components/bfc/site";
import { rankings } from "@/lib/bfc-data";

export const metadata: Metadata = {
  title: "Rankings",
  description:
    "Official BFC rankings — Men's MMA, Women's MMA, Brazilian Jiu-Jitsu and Muay Thai.",
  openGraph: {
    title: "Rankings | Battle For Champions",
    description:
      "Official BFC rankings — Men's MMA, Women's MMA, Brazilian Jiu-Jitsu and Muay Thai.",
  },
};

export default function RankingsPage() {
  return (
    <>
      <PageHero
        label="BFC rankings"
        title="Rankings"
        sub="The top athletes in each BFC discipline, updated after every event."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {rankings.map((r) => (
            <div key={r.title} className="border border-border bg-surface-raised">
              <h2 className="bg-primary px-6 py-4 text-3xl text-primary-foreground">{r.title}</h2>
              <ol>
                {r.list.map((n, i) => (
                  <li
                    key={n}
                    className={`flex items-center gap-5 border-t border-border px-6 py-4 first:border-t-0 ${
                      i === 0 ? "bg-championship/5" : ""
                    }`}
                  >
                    <span
                      className={`font-display text-3xl font-black ${
                        i === 0 ? "text-championship" : "text-muted-foreground"
                      }`}
                    >
                      {i === 0 ? "C" : i}
                    </span>
                    <span className="font-display text-2xl font-black uppercase">{n}</span>
                    {i === 0 ? (
                      <span className="ml-auto text-[10px] font-black uppercase tracking-widest text-championship">
                        Champion
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
