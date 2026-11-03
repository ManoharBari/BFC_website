import type { Metadata } from "next";
import { RankingTableClient } from "./rankings-table-client";

export const metadata: Metadata = {
  title: "Ranking Table & Division Leaderboard | Battle For Champions (BFC)",
  description:
    "Official BFC ranking tables and fighter leaderboards across Featherweight, Lightweight, and Welterweight divisions in Mauritius.",
  openGraph: {
    title: "Ranking Table & Division Leaderboard | Battle For Champions",
    description:
      "Official BFC ranking tables and fighter leaderboards across Featherweight, Lightweight, and Welterweight divisions in Mauritius.",
  },
};

export default function RankingsHistoryPage() {
  return <RankingTableClient />;
}
