import type { Metadata } from "next";
import { RankingTableClient } from "./rankings-table-client";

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

export default function RankingsHistoryPage() {
  return <RankingTableClient />;
}
