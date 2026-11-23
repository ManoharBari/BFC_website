import type { Metadata } from "next";
import { ShopClient } from "./shop-client";
import { JsonLd } from "@/components/seo/json-ld";
import { getBreadcrumbSchema, getShopCollectionSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Official Fight Store | BFC Combat Gear & Merch Mauritius",
  description:
    "Official Battle For Champions fight store in Mauritius. Drop 01 walkout tees, IBJJF-approved compression rashguards, fight shorts, and arena hoodies.",
  alternates: {
    canonical: "https://bfcsports.mu/shop",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Official Fight Store | BFC Combat Gear & Merch Mauritius",
    description:
      "Official Battle For Champions fight store in Mauritius. Drop 01 walkout tees, IBJJF-approved compression rashguards, fight shorts, and arena hoodies.",
    url: "https://bfcsports.mu/shop",
    type: "website",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Battle For Champions Fight Gear and Merchandise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Official Fight Store | BFC Combat Gear & Merch Mauritius",
    description:
      "Official Battle For Champions fight store — Walkout tees, compression rashguards, and fight shorts.",
    images: ["/assets/og-image.jpg"],
  },
};

export default function ShopPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Shop", url: "/shop" },
  ]);

  return (
    <>
      <JsonLd schema={[breadcrumbs, getShopCollectionSchema()]} />
      <ShopClient />
    </>
  );
}
