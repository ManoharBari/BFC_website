import type { Metadata } from "next";
import { PageHero, Section } from "@/components/bfc/site";
import { products } from "@/lib/bfc-data";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Official Battle For Champions merchandise — fight tees, rash guards, hoodies and caps.",
  openGraph: {
    title: "Shop | Battle For Champions",
    description:
      "Official Battle For Champions merchandise — fight tees, rash guards, hoodies and caps.",
  },
};

export default function ShopPage() {
  return (
    <>
      <PageHero
        label="Official merch"
        title="BFC shop"
        sub="Rep the fight. Official BFC gear — online store coming soon."
      />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <article key={p.name} className="group bg-card-light text-card-light-foreground">
              <div className="aspect-square overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h2 className="text-2xl">{p.name}</h2>
                <p className="mt-1 font-bold text-primary">{p.price}</p>
                <button
                  type="button"
                  disabled
                  className="subscribe-cut mt-4 h-11 w-full bg-card-light-foreground text-xs font-bold uppercase tracking-wider text-card-light opacity-80"
                >
                  Coming soon
                </button>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
