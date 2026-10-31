import type { Metadata } from "next";
import { ShopClient } from "./shop-client";

export const metadata: Metadata = {
  title: "Shop & Official Merch | Battle For Champions (BFC)",
  description:
    "Official Battle For Champions fight store — Walkout tees, compression rashguards, fight shorts, hoodies, and accessories.",
  openGraph: {
    title: "Shop & Official Merch | Battle For Champions",
    description:
      "Official Battle For Champions fight store — Walkout tees, compression rashguards, fight shorts, hoodies, and accessories.",
  },
};

export default function ShopPage() {
  return <ShopClient />;
}
