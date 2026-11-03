import type { Metadata } from "next";
import { ShopClient } from "./shop-client";

export const metadata: Metadata = {
  title: "Shop (Coming Soon) | Official Merch | Battle For Champions (BFC)",
  description:
    "Official Battle For Champions fight store — Walkout tees, compression rashguards, fight shorts, hoodies, and accessories. Coming Soon.",
  openGraph: {
    title: "Shop (Coming Soon) | Official Merch | Battle For Champions",
    description:
      "Official Battle For Champions fight store — Walkout tees, compression rashguards, fight shorts, hoodies, and accessories. Coming Soon.",
  },
};

export default function ShopPage() {
  return <ShopClient />;
}
