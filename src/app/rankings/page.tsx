import type { Metadata } from "next";
import { PageHero, Section } from "@/components/bfc/site";
import { rankings as fallbackRankings } from "@/lib/bfc-data";
import { JsonLd } from "@/components/seo/json-ld";
import { getBreadcrumbSchema, getDivisionRankingsSchema } from "@/lib/schema";
import { client } from "@/sanity/client";
import { RANKINGS_QUERY } from "@/sanity/queries";
import { adaptRanking } from "@/sanity/adapters";

export const metadata: Metadata = {
  title: "Mauritius MMA Rankings & Standings | BFC",
  description:
    "Official Battle For Champions (BFC) fighter rankings across Men's MMA, Women's MMA, Brazilian Jiu-Jitsu and Muay Thai divisions in Mauritius.",
  alternates: {
    canonical: "https://bfcsports.mu/rankings",
  },
  openGraph: {
    title: "Mauritius MMA Rankings & Standings | BFC",
    description:
      "Official Battle For Champions (BFC) fighter rankings across Men's MMA, Women's MMA, Brazilian Jiu-Jitsu and Muay Thai divisions in Mauritius.",
    url: "https://bfcsports.mu/rankings",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Official BFC Rankings Mauritius",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mauritius MMA Rankings & Standings | BFC",
    description:
      "Official fighter division rankings across MMA, BJJ, and Muay Thai from Battle For Champions Mauritius.",
    images: ["/assets/og-image.jpg"],
  },
};

export default async function RankingsPage() {
  const sanityRankings = await client.fetch(RANKINGS_QUERY).catch(() => []);
  const rankingList =
    Array.isArray(sanityRankings) && sanityRankings.length > 0
      ? sanityRankings.map((r, i) => adaptRanking(r, i))
      : fallbackRankings;

  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Rankings", url: "/rankings" },
  ]);

  return (
    <>
      <JsonLd schema={[breadcrumbs, getDivisionRankingsSchema(rankingList)]} />
      <PageHero
        label="BFC rankings"
        title="Rankings"
        sub="The top athletes in each BFC discipline, updated after every event."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {rankingList.map((r) => (
            <div key={r.title} className="border border-border bg-surface-raised shadow-sm">
              <h2 className="bg-primary px-4 py-3.5 sm:px-6 sm:py-4 text-2xl sm:text-3xl text-primary-foreground">{r.title}</h2>
              <ol>
                {r.list.map((n, i) => (
                  <li
                    key={n}
                    className={`flex items-center gap-3 sm:gap-5 border-t border-border px-4 py-3.5 sm:px-6 sm:py-4 first:border-t-0 ${
                      i === 0 ? "bg-championship/5" : ""
                    }`}
                  >
                    <span
                      className={`font-display text-2xl sm:text-3xl font-black shrink-0 ${
                        i === 0 ? "text-championship" : "text-muted-foreground"
                      }`}
                    >
                      {i === 0 ? "C" : i}
                    </span>
                    <span className="font-display text-xl sm:text-2xl font-black uppercase truncate">{n}</span>
                    {i === 0 ? (
                      <span className="ml-auto shrink-0 rounded bg-championship/15 px-2 py-0.5 text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-championship">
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
