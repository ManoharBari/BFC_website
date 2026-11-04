"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { images } from "@/lib/bfc-data";

export interface NewsArticle {
  slug: string;
  title: string;
  category: string;
  date: string;
  image?: string;
  excerpt?: string;
  tags?: string[];
}

// Exact ripped/torn paper edge extracted from reference image
const BOT_TORN_PATH =
  "M0,26 L0,15 L4,16 L8,16 L12,16 L16,16 L20,16 L24,14 L28,15 L32,15 L36,15 L40,15 L44,14 L48,13 L52,10 L56,13 L60,13 L64,13 L68,13 L72,13 L76,12 L80,13 L84,13 L88,13 L92,13 L96,13 L100,13 L104,12 L108,12 L112,12 L116,12 L120,12 L124,12 L128,12 L132,12 L136,12 L140,14 L144,15 L148,15 L152,15 L156,15 L160,14 L164,15 L168,14 L172,13 L176,13 L180,13 L184,12 L188,12 L192,12 L196,14 L200,14 L204,14 L208,13 L212,13 L216,14 L220,14 L224,14 L228,14 L232,14 L236,14 L240,13 L244,13 L248,13 L252,13 L256,13 L260,14 L264,15 L268,15 L272,15 L276,15 L280,15 L284,15 L288,15 L292,13 L296,15 L300,16 L304,16 L308,15 L312,16 L316,16 L320,15 L324,15 L328,15 L332,16 L336,16 L340,16 L344,15 L348,14 L352,14 L356,15 L360,15 L364,12 L368,12 L372,12 L376,14 L380,15 L384,15 L388,15 L392,15 L396,15 L400,15 L404,15 L408,15 L412,15 L416,15 L420,15 L424,14 L428,14 L432,15 L436,15 L440,15 L444,15 L448,15 L452,15 L456,15 L460,16 L464,16 L468,16 L472,15 L476,15 L480,14 L484,15 L488,15 L492,14 L496,14 L500,14 L504,14 L508,14 L512,14 L516,13 L520,14 L524,15 L528,15 L532,15 L536,15 L540,15 L544,15 L548,16 L552,14 L556,14 L560,13 L564,14 L568,14 L572,15 L576,14 L580,14 L584,14 L588,14 L592,12 L596,13 L600,13 L604,13 L608,13 L612,14 L616,15 L620,16 L624,15 L628,15 L632,15 L636,16 L640,15 L644,16 L648,16 L652,16 L656,16 L660,16 L664,15 L668,15 L672,15 L676,14 L680,15 L684,15 L688,15 L692,15 L696,16 L700,16 L704,14 L708,14 L712,13 L716,14 L720,14 L724,13 L728,13 L732,13 L736,13 L740,13 L744,14 L748,15 L752,14 L756,14 L760,15 L764,15 L768,15 L772,15 L776,15 L780,15 L784,14 L788,14 L792,14 L796,14 L800,13 L804,13 L808,13 L812,13 L816,12 L820,13 L824,13 L828,13 L832,13 L836,13 L840,13 L844,12 L848,11 L852,7 L856,7 L860,7 L864,7 L868,8 L872,8 L876,8 L880,8 L884,9 L888,14 L892,14 L896,14 L900,14 L904,13 L908,12 L912,13 L916,13 L920,14 L924,14 L928,14 L932,19 L936,19 L940,19 L944,19 L948,18 L952,19 L956,19 L960,18 L964,18 L968,16 L972,16 L976,16 L980,16 L984,16 L988,16 L992,16 L996,16 L1000,16 L1004,16 L1008,16 L1012,15 L1016,14 L1020,12 L1024,11 L1024,26 Z";

function TornEdgeBottom() {
  return (
    <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 overflow-hidden leading-none select-none">
      <svg
        viewBox="0 0 1024 26"
        fill="currentColor"
        preserveAspectRatio="none"
        className="h-7 w-full text-card-light sm:h-11 md:h-14 lg:h-16"
        aria-hidden="true"
      >
        <path d={BOT_TORN_PATH} />
      </svg>
    </div>
  );
}

const ALL_NEWS_POSTS: NewsArticle[] = [
  {
    slug: "event-highlights",
    category: "COMBAT",
    title: "TITLE FIGHTS, UPSETS, AND RISING STARS – THE BEST MMA MOMENTS OF THE YEAR",
    date: "Jul 12, 2026",
    image: "/assets/bfc-cage-arena.jpg",
    excerpt:
      "A thrilling season in Mauritius delivered high-stakes title confrontations, jaw-dropping counter knockouts, and rising prospects asserting their championship pedigree inside the octagon.",
    tags: ["Fight Night", "Championship", "Knockout", "Title Defense"],
  },
  {
    slug: "bfc-2026-all-you-need-to-know",
    category: "COMBAT",
    title: "VINICIUS OLIVEIRA AND BERNARDO SOPAJ COMBINED FOR ONE OF THE CRAZIEST FIGHTS",
    date: "Jun 2, 2026",
    image: "/assets/bfc-action.jpg",
    excerpt:
      "Non-stop volume striking, flying knees, and furious grappling exchanges pushed both fighters to the absolute edge of human endurance in front of an electric Phoenix Gymnasium crowd.",
    tags: ["Fight Night", "Mauritius", "Phoenix Gym", "Combat"],
  },
  {
    slug: "official-fight-card",
    category: "WRESTLING",
    title: "THE SPIRIT OF THE OCTAGON WITH UNMATCHED CRAFTSMANSHIP RARE",
    date: "Apr 2, 2026",
    image: "/assets/bfc-news-muaythai.jpg",
    excerpt:
      "From technical double-leg takedowns to intricate high-elbow guillotines, BFC athletes demonstrate the true artistry and gritty discipline demanded by sanctioned mixed martial arts.",
    tags: ["Championship", "GAMMA", "Grappling", "Submission"],
  },
  {
    slug: "meet-the-athletes",
    category: "FIGHTER",
    title: "FIGHT BREAKDOWN: HOW JAKE CARTER ALMOST TOOK DOWN ALEX SILVA",
    date: "Feb 24, 2026",
    image: "/assets/bfc-training.jpg",
    excerpt:
      "A tactical analysis of the five-round championship war: how early leg kick investments opened up critical wrestling entries before the champion mounted his dramatic final-round escape.",
    tags: ["Fight Night", "Striking", "Knockout", "Ringside"],
  },
  {
    slug: "champions-crowned",
    category: "WRESTLING",
    title: "ALEX SILVA'S KNOCKOUT VICTORY: THE FIGHT THAT SHOOK THE MMA WORLD!",
    date: "Feb 20, 2026",
    image: "/assets/bfc-news-hero.jpg",
    excerpt:
      "Precision beats power and timing beats speed. Reviewing the decisive right cross that ended the undefeated challenger's streak and cemented Silva's legacy at the top of the division.",
    tags: ["Knockout", "Title Defense", "Mauritius", "MBJJF"],
  },
  {
    slug: "behind-the-scenes",
    category: "WRESTLING",
    title: "MMA SERIES IS BACK TO ITALY WITH THE INTERNATIONAL ARENA EVENT",
    date: "Feb 10, 2026",
    image: "/assets/bfc-hero.jpg",
    excerpt:
      "International matchmaking delegations converge as BFC prepares an Indian Ocean showcase featuring cross-promotional bouts between European wrestling standouts and Mauritius' champions.",
    tags: ["GAMMA", "Fight Night", "Phoenix Gym"],
  },
  {
    slug: "event-highlights",
    category: "WRESTLING",
    title: "THE EVOLUTION OF STRIKING IN MMA – FROM KARATE TO KNOCKOUTS",
    date: "Jan 17, 2026",
    image: "/assets/bfc-faq.jpg",
    excerpt:
      "Modern cage combat has witnessed an unprecedented convergence of Muay Thai leg dexterity, boxing head movement, and Dutch-style combinations designed specifically to counter takedown threats.",
    tags: ["Striking", "Muay Thai", "Knockout"],
  },
  {
    slug: "meet-the-athletes",
    category: "FIGHTER",
    title: "GROUND GAME 101: WHY GRAPPLING WINS FIGHTS IN MODERN MMA",
    date: "Dec 30, 2025",
    image: "/assets/bfc-news-2.jpg",
    excerpt:
      "Cage control, wrist rides, and mat returns dictate where the bout takes place. Why black belt level Jiu-Jitsu remains the supreme equalizer against explosive knockout artists.",
    tags: ["Grappling", "Submission", "MBJJF", "Ringside"],
  },
];

const SIDEBAR_LATEST_POSTS = [
  {
    slug: "champions-crowned",
    title: "ALEX SILVA'S KNOCKOUT VICTORY: THE FIGHT THAT SHOOK THE MMA WORLD!",
    date: "Feb 20, 2026",
    image: "/assets/bfc-news-hero.jpg",
  },
  {
    slug: "meet-the-athletes",
    title: "FIGHT BREAKDOWN: HOW JAKE CARTER ALMOST TOOK DOWN ALEX SILVA",
    date: "Feb 24, 2026",
    image: "/assets/bfc-training.jpg",
  },
  {
    slug: "official-fight-card",
    title: "THE SPIRIT OF THE OCTAGON WITH UNMATCHED CRAFTSMANSHIP RARE",
    date: "Apr 2, 2026",
    image: "/assets/bfc-news-muaythai.jpg",
  },
];

const CATEGORIES_DATA = [
  { name: "Combat", count: 4 },
  { name: "Fighter", count: 6 },
  { name: "MMA", count: 8 },
  { name: "Wrestling", count: 5 },
  { name: "Highlights", count: 3 },
  { name: "Events", count: 7 },
];

const ARCHIVES_DATA = [
  "October 2026",
  "June 2026",
  "May 2026",
  "April 2026",
  "February 2026",
  "December 2025",
];

const TAGS_DATA = [
  "Fight Night",
  "Championship",
  "Mauritius",
  "Knockout",
  "Phoenix Gym",
  "GAMMA",
  "MBJJF",
  "Ringside",
  "Title Defense",
  "Striking",
  "Grappling",
  "Submission",
  "Muay Thai",
];

export function NewsClient({ initialArticles }: { initialArticles?: NewsArticle[] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Combine initial Sanity articles with rich fallback posts
  const postsSource =
    initialArticles && initialArticles.length >= 6
      ? initialArticles.map((a, i) => ({
          ...a,
          image: a.image || ALL_NEWS_POSTS[i % ALL_NEWS_POSTS.length]!.image,
          excerpt:
            a.excerpt ||
            ALL_NEWS_POSTS[i % ALL_NEWS_POSTS.length]!.excerpt,
          tags: ALL_NEWS_POSTS[i % ALL_NEWS_POSTS.length]!.tags,
        }))
      : ALL_NEWS_POSTS;

  // Filter posts based on search term, category, and tag
  const filteredPosts = postsSource.filter((post) => {
    const matchesSearch =
      searchTerm.trim() === "" ||
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (post.excerpt && post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory =
      activeCategory === "All" ||
      post.category.toUpperCase() === activeCategory.toUpperCase();

    const matchesTag =
      !activeTag || (post.tags && post.tags.includes(activeTag));

    return matchesSearch && matchesCategory && matchesTag;
  });

  const postsPerPage = 6;
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage) || 1;
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handleCategorySelect = (category: string) => {
    setActiveCategory((prev) => (prev === category ? "All" : category));
    setActiveTag(null);
    setCurrentPage(1);
  };

  const handleTagSelect = (tag: string) => {
    setActiveTag((prev) => (prev === tag ? null : tag));
    setActiveCategory("All");
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setActiveCategory("All");
    setActiveTag(null);
    setCurrentPage(1);
  };

  return (
    <>
      {/* 1. Hero Banner: Dark Cage Arena + Big Shoulders Heading + Torn Edge */}
      <section className="relative min-h-[46vh] sm:min-h-[50vh] flex flex-col justify-end overflow-hidden bg-black pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
        {/* Background Cage Arena Photo */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/bfc-cage-arena.jpg"
            alt="BFC Octagon Cage Arena Background"
            className="h-full w-full object-cover object-center brightness-60 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/85" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 mx-auto w-full max-w-7xl flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl xs:text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase leading-none tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
              NEWS <span className="sr-only">— Battle For Champions Bulletins Mauritius</span>
            </h1>
          </div>
          <div className="pb-2">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-white/60">
              <Link href="/" className="hover:text-primary transition-colors">
                HOME
              </Link>{" "}
              /{" "}
              <Link href="/news" className="hover:text-primary transition-colors">
                NEWS
              </Link>{" "}
            </p>
          </div>
        </div>

        {/* Signature Ripped Paper Tear Transition */}
        <TornEdgeBottom />
      </section>

      {/* 2. Main Section: 2-Column Layout (News Feed Left + Sidebar Right) */}
      <section className="relative bg-card-light text-card-light-foreground pt-12 sm:pt-16 pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-start">
            {/* Left Column: Full-Width News Articles Stack (lg:col-span-8) */}
            <div className="lg:col-span-8 space-y-8 sm:space-y-12">
              {/* Active Filter Notice */}
              {(activeCategory !== "All" || activeTag || searchTerm) && (
                <div className="flex flex-wrap items-center justify-between gap-3 border border-card-light-foreground/15 bg-white p-4 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-black uppercase tracking-wider text-card-light-foreground">
                      Filtered by:
                    </span>
                    {activeCategory !== "All" && (
                      <span className="bg-primary/10 border border-primary/30 px-2 py-0.5 font-bold uppercase text-primary">
                        Category: {activeCategory}
                      </span>
                    )}
                    {activeTag && (
                      <span className="bg-primary/10 border border-primary/30 px-2 py-0.5 font-bold uppercase text-primary">
                        Tag: {activeTag}
                      </span>
                    )}
                    {searchTerm && (
                      <span className="bg-primary/10 border border-primary/30 px-2 py-0.5 font-bold uppercase text-primary">
                        Search: &ldquo;{searchTerm}&rdquo;
                      </span>
                    )}
                  </div>
                  <button
                    onClick={handleClearFilters}
                    className="text-primary font-bold uppercase tracking-wider hover:underline cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>
              )}

              {currentPosts.length === 0 ? (
                <div className="border border-card-light-foreground/15 bg-white p-12 text-center shadow-xs">
                  <p className="font-display text-2xl font-black uppercase text-card-light-foreground">
                    No articles found
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-card-light-foreground/60">
                    Try another search keyword or browse all categories.
                  </p>
                  <button
                    onClick={handleClearFilters}
                    className="mt-6 inline-flex h-10 items-center justify-center bg-primary px-6 text-xs font-black uppercase tracking-wider text-white hover:bg-primary-strong cursor-pointer"
                  >
                    Reset Filter
                  </button>
                </div>
              ) : (
                currentPosts.map((article) => (
                  <article
                    key={article.title + article.slug}
                    className="group bg-white border border-card-light-foreground/15 shadow-2xs overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-lg"
                  >
                    {/* Large Featured Image */}
                    <Link
                      href={`/news/${article.slug}`}
                      className="block relative h-64 sm:h-80 md:h-[400px] w-full overflow-hidden bg-surface-deep"
                    >
                      <img
                        src={article.image || images.actionImage}
                        alt={article.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-103"
                      />
                    </Link>

                    {/* Article Content */}
                    <div className="p-6 sm:p-8 md:p-10">
                      {/* Red Category with Indicator Triangle */}
                      <div className="flex items-center gap-1.5">
                        <span
                          aria-hidden="true"
                          className="inline-block h-0 w-0 border-b-[7px] border-b-primary border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent"
                        />
                        <button
                          onClick={() => handleCategorySelect(article.category)}
                          className="text-[11px] font-black uppercase tracking-[0.25em] text-primary hover:underline cursor-pointer"
                        >
                          {article.category}
                        </button>
                      </div>

                      {/* Main Title */}
                      <h2 className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl font-black uppercase leading-tight tracking-tight text-card-light-foreground transition-colors duration-200 group-hover:text-primary">
                        <Link href={`/news/${article.slug}`}>{article.title}</Link>
                      </h2>

                      {/* Excerpt Snippet */}
                      <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-card-light-foreground/75 font-sans">
                        {article.excerpt}
                      </p>

                      {/* Date */}
                      <p className="mt-5 text-xs font-semibold text-card-light-foreground/50">
                        {article.date}
                      </p>
                    </div>
                  </article>
                ))
              )}

              {/* Numeric Pagination (matches reference image) */}
              {totalPages > 1 && (
                <div className="pt-4 flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pg) => (
                    <button
                      key={pg}
                      onClick={() => {
                        setCurrentPage(pg);
                        window.scrollTo({ top: 350, behavior: "smooth" });
                      }}
                      className={`h-9 w-9 flex items-center justify-center text-xs font-black uppercase transition-colors cursor-pointer ${
                        currentPage === pg
                          ? "bg-primary text-white shadow-xs"
                          : "bg-white border border-card-light-foreground/20 text-card-light-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      {pg}
                    </button>
                  ))}

                  {currentPage < totalPages && (
                    <button
                      onClick={() => {
                        setCurrentPage((prev) => Math.min(prev + 1, totalPages));
                        window.scrollTo({ top: 350, behavior: "smooth" });
                      }}
                      className="h-9 px-4 bg-white border border-card-light-foreground/20 text-card-light-foreground text-xs font-bold uppercase hover:border-primary hover:text-primary transition-colors cursor-pointer"
                    >
                      Next Page
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Right Column: Widgets Sidebar (lg:col-span-4) */}
            <aside className="lg:col-span-4 space-y-10 sm:space-y-12">
              {/* Search Widget */}
              <div>
                <form onSubmit={handleSearch} className="flex">
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="h-11 flex-1 border border-card-light-foreground/20 bg-white px-4 text-xs font-semibold text-card-light-foreground placeholder:text-card-light-foreground/40 focus:border-primary focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Search articles"
                    className="flex h-11 w-11 shrink-0 items-center justify-center bg-surface-deep text-white transition-colors hover:bg-primary cursor-pointer"
                  >
                    <Search className="h-4 w-4" />
                  </button>
                </form>
              </div>

              {/* LATEST POSTS Widget */}
              <div>
                <h3 className="font-display text-xl font-black uppercase tracking-wider text-card-light-foreground">
                  LATEST POSTS
                </h3>
                <div className="mt-5 space-y-4">
                  {SIDEBAR_LATEST_POSTS.map((post) => (
                    <article
                      key={post.title}
                      className="group flex gap-3.5 items-center pb-4 border-b border-card-light-foreground/10 last:border-b-0 last:pb-0"
                    >
                      {/* Thumbnail */}
                      <Link
                        href={`/news/${post.slug}`}
                        className="shrink-0 overflow-hidden bg-surface-deep w-16 h-16 sm:w-20 sm:h-20"
                      >
                        <img
                          src={post.image}
                          alt={post.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                        />
                      </Link>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-display text-xs sm:text-sm font-bold uppercase leading-snug line-clamp-2 text-card-light-foreground group-hover:text-primary transition-colors">
                          <Link href={`/news/${post.slug}`}>{post.title}</Link>
                        </h4>
                        <p className="mt-1.5 text-[11px] font-semibold text-card-light-foreground/50">
                          {post.date}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* CATEGORIES Widget */}
              <div>
                <h3 className="font-display text-xl font-black uppercase tracking-wider text-card-light-foreground">
                  CATEGORIES
                </h3>
                <ul className="mt-4 divide-y divide-card-light-foreground/10 text-xs font-bold uppercase">
                  {CATEGORIES_DATA.map((cat) => (
                    <li key={cat.name}>
                      <button
                        onClick={() => handleCategorySelect(cat.name)}
                        className={`flex w-full items-center justify-between py-2.5 transition-colors hover:text-primary cursor-pointer ${
                          activeCategory.toUpperCase() === cat.name.toUpperCase()
                            ? "text-primary font-black"
                            : "text-card-light-foreground/75"
                        }`}
                      >
                        <span>{cat.name}</span>
                        <span className="text-[11px] text-card-light-foreground/45">
                          ({cat.count})
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ARCHIVES Widget */}
              <div>
                <h3 className="font-display text-xl font-black uppercase tracking-wider text-card-light-foreground">
                  ARCHIVES
                </h3>
                <ul className="mt-4 divide-y divide-card-light-foreground/10 text-xs font-semibold text-card-light-foreground/75">
                  {ARCHIVES_DATA.map((arch) => (
                    <li key={arch}>
                      <button
                        onClick={() => {
                          setSearchTerm(arch.split(" ")[0] || "");
                          setCurrentPage(1);
                        }}
                        className="block w-full text-left py-2.5 transition-colors hover:text-primary cursor-pointer"
                      >
                        {arch}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* TAGS Widget */}
              <div>
                <h3 className="font-display text-xl font-black uppercase tracking-wider text-card-light-foreground">
                  TAGS
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {TAGS_DATA.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => handleTagSelect(tag)}
                      className={`border px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        activeTag === tag
                          ? "border-primary bg-primary text-white"
                          : "border-card-light-foreground/20 bg-white text-card-light-foreground/80 hover:border-primary hover:text-primary"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
