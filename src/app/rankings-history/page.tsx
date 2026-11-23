import type { Metadata } from "next";
import { RankingTableClient } from "./rankings-table-client";
import { JsonLd } from "@/components/seo/json-ld";
import { getBreadcrumbSchema, getDivisionRankingsSchema } from "@/lib/schema";
import { client } from "@/sanity/client";
import { RANKINGS_QUERY } from "@/sanity/queries";
import { adaptDivisionTable } from "@/sanity/adapters";
import { rankings as fallbackRankings } from "@/lib/bfc-data";

export const metadata: Metadata = {
  title: "MMA Division Leaderboards Mauritius | BFC Rankings",
  description:
    "Historical and current BFC fighter ranking tables, bout win/loss points, and divisional standings for combat athletes in Mauritius.",
  alternates: {
    canonical: "https://bfcsports.mu/rankings-history",
  },
  openGraph: {
    title: "MMA Division Leaderboards Mauritius | BFC Rankings",
    description:
      "Historical and current BFC fighter ranking tables, bout win/loss points, and divisional standings for combat athletes in Mauritius.",
    url: "https://bfcsports.mu/rankings-history",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BFC MMA Ranking Tables Mauritius",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MMA Division Leaderboards Mauritius | BFC Rankings",
    description:
      "Historical and current BFC fighter ranking tables and divisional standings in Mauritius.",
    images: ["/assets/og-image.jpg"],
  },
};

export default async function RankingsHistoryPage() {
  const sanityRankings = await client.fetch(RANKINGS_QUERY).catch(() => []);
  const initialTables =
    Array.isArray(sanityRankings) && sanityRankings.length > 0
      ? sanityRankings.map((r) => adaptDivisionTable(r)).filter(Boolean)
      : undefined;

  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Rankings", url: "/rankings" },
    { name: "History", url: "/rankings-history" },
  ]);

  return (
    <>
      <JsonLd schema={[breadcrumbs, getDivisionRankingsSchema(fallbackRankings)]} />
      <RankingTableClient initialTables={initialTables as any} />
    </>
  );
}
