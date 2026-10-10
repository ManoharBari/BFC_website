"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/bfc/site";

export const featuredNewsData = {
  hero: {
    category: "FIGHTER",
    title: "FIGHT BREAKDOWN: HOW JAKE CARTER ALMOST TOOK DOWN ALEX SILVA",
    excerpt:
      "A Clash of Styles The MMA Championship 2025 delivered an unforgettable showdown between Alex \"The Destroyer\" Silva and Jake \"Iron Fist\" Carter at Madison...",
    date: "Feb 24, 2025",
    image: "/assets/bfc-news-hero.jpg",
    link: "/news/bfc-2026-all-you-need-to-know",
  },
  sidebar: [
    {
      category: "MMA",
      title: "UPCOMING FIGHTS YOU CAN'T MISS – THE HOTTEST MMA MATCHUPS OF 2025",
      date: "Oct 11, 2024",
      image: "/assets/bfc-news-muaythai.jpg",
      link: "/news/official-fight-card",
    },
    {
      category: "MMA",
      title: "WHAT'S NEXT FOR ALEX SILVA? PREDICTING HIS FIRST TITLE DEFENSE",
      date: "Jul 30, 2024",
      image: "/assets/bfc-news-2.jpg",
      link: "/news/meet-the-athletes",
    },
    {
      category: "UNCATEGORIZED",
      title: "TITLE FIGHTS, UPSETS, AND RISING STARS – THE BEST MMA MOMENTS OF THE YEAR",
      date: "Jul 12, 2024",
      image: "/assets/bfc-news-1.jpg",
      link: "/news/event-highlights",
    },
  ],
};

export function FeaturedNewsSection() {
  const { hero, sidebar } = featuredNewsData;

  return (
    <section className="relative overflow-hidden border-t-2 border-primary bg-card-light py-14 text-card-light-foreground sm:py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Header */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-0 w-0 border-b-[8px] border-b-primary border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent"
                />
                <p className="text-xs font-black uppercase tracking-[0.25em] text-primary">
                  NEWS
                </p>
              </div>
              <h2 className="mt-2.5 font-display text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-card-light-foreground">
                FEATURED NEWS
              </h2>
            </div>

            {/* Cut-Corner "VIEW ALL NEWS" Button */}
            <Link
              href="/news"
              className="subscribe-cut group relative inline-flex self-start items-center justify-center border border-card-light-foreground/80 bg-transparent px-6 py-3 font-display text-xs font-black uppercase tracking-wider text-card-light-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground sm:self-auto"
            >
              <span>VIEW ALL NEWS</span>
              <span
                aria-hidden="true"
                className="absolute bottom-1 right-1 h-0 w-0 border-b-[5px] border-b-card-light-foreground border-l-[5px] border-l-transparent transition-colors group-hover:border-b-primary-foreground"
              />
            </Link>
          </div>

          {/* Asymmetric 2-Column Grid */}
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12">
            {/* Left Column: Large Hero Article */}
            <article className="group flex flex-col lg:col-span-6">
              <Link href={hero.link} className="block overflow-hidden bg-surface-deep shadow-lg">
                <img
                  src={hero.image}
                  alt={hero.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="h-64 sm:h-80 md:h-[350px] lg:h-[380px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </Link>
              <div className="pt-5">
                <div className="flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="inline-block h-0 w-0 border-b-[7px] border-b-primary border-l-[4.5px] border-l-transparent border-r-[4.5px] border-r-transparent"
                  />
                  <p className="text-[11px] font-black uppercase tracking-[0.25em] text-primary">
                    {hero.category}
                  </p>
                </div>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-black uppercase leading-tight tracking-tight text-card-light-foreground transition-colors duration-200 group-hover:text-primary">
                  <Link href={hero.link}>{hero.title}</Link>
                </h3>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-card-light-foreground/70 font-sans line-clamp-3">
                  {hero.excerpt}
                </p>
                <p className="mt-4 text-xs font-semibold text-card-light-foreground/50">
                  {hero.date}
                </p>
              </div>
            </article>

            {/* Right Column: 3 Stacked Horizontal Articles */}
            <div className="flex flex-col justify-between gap-6 sm:gap-7 lg:col-span-6">
              {sidebar.map((item) => (
                <article
                  key={item.title}
                  className="group flex flex-col sm:flex-row gap-4 sm:gap-5 pb-6 border-b border-card-light-foreground/10 last:border-b-0 last:pb-0"
                >
                  {/* Thumbnail Image */}
                  <Link
                    href={item.link}
                    className="shrink-0 overflow-hidden bg-surface-deep shadow-md w-full sm:w-44 md:w-52 h-44 sm:h-32 md:h-34"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      width={400}
                      height={280}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                  </Link>

                  {/* Article Info */}
                  <div className="flex flex-1 flex-col justify-between py-0.5">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span
                          aria-hidden="true"
                          className="inline-block h-0 w-0 border-b-[7px] border-b-primary border-l-[4.5px] border-l-transparent border-r-[4.5px] border-r-transparent"
                        />
                        <p className="text-[11px] font-black uppercase tracking-[0.25em] text-primary">
                          {item.category}
                        </p>
                      </div>
                      <h3 className="mt-1.5 font-display text-lg sm:text-xl md:text-2xl font-bold uppercase leading-snug tracking-tight text-card-light-foreground transition-colors duration-200 group-hover:text-primary">
                        <Link href={item.link}>{item.title}</Link>
                      </h3>
                    </div>
                    <p className="mt-3 text-xs font-semibold text-card-light-foreground/50">
                      {item.date}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
