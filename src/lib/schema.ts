/**
 * Schema.org JSON-LD Structured Data Generators for Battle For Champions (BFC)
 * Fully compliant with Google Rich Results & schema.org specifications.
 */

export const BASE_URL = "https://bfcsports.mu";
export const BRAND_NAME = "Battle For Champions";
export const BRAND_SHORT = "BFC";
export const DEFAULT_OG_IMAGE = `${BASE_URL}/assets/og-image.jpg`;
export const LOGO_URL = `${BASE_URL}/icon.png`;

/**
 * Organization + SportsOrganization schema for BFC
 */
export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["SportsOrganization", "Organization"],
    "@id": `${BASE_URL}/#organization`,
    name: BRAND_NAME,
    alternateName: ["BFC", "BFC Mauritius", "Battle For Champions Mauritius"],
    url: BASE_URL,
    logo: {
      "@type": "ImageObject",
      url: LOGO_URL,
      width: "512",
      height: "512",
    },
    image: DEFAULT_OG_IMAGE,
    description:
      "Battle For Champions (BFC) is Mauritius' premier combat sports championship, staging elite Mixed Martial Arts (MMA), Muay Thai, and Brazilian Jiu-Jitsu (BJJ) events sanctioned by GAMMA Mauritius and MBJJF.",
    telephone: "+230 460 1200",
    email: "management@bfcsports.mu",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Phoenix Gymnasium Arena, Independence Avenue",
      addressLocality: "Phoenix",
      addressRegion: "Plaines Wilhems",
      postalCode: "73501", // TODO(content): verify official venue/headquarters postal code
      addressCountry: "MU",
    },
    sameAs: [
      "https://www.facebook.com/bfcsportsmu", // TODO(content): official Facebook page
      "https://www.instagram.com/bfcsportsmu", // TODO(content): official Instagram handle
      "https://www.youtube.com/@bfcsportsmu", // TODO(content): official YouTube channel
    ],
    memberOf: [
      {
        "@type": "SportsOrganization",
        name: "Global Association of Mixed Martial Arts (GAMMA) Mauritius",
        alternateName: "GAMMA Mauritius",
      },
      {
        "@type": "SportsOrganization",
        name: "Mauritius Brazilian Jiu-Jitsu Federation (MBJJF)",
        alternateName: "MBJJF",
      },
    ],
  };
}

/**
 * WebSite schema (SearchAction omitted because site search does not exist)
 */
export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    url: BASE_URL,
    name: BRAND_NAME,
    alternateName: "BFC Mauritius",
    description: "Official website of Battle For Champions — Mauritius' premier combat sports championship.",
    publisher: {
      "@id": `${BASE_URL}/#organization`,
    },
    inLanguage: "en-MU",
  };
}

export interface BoutCompetitor {
  name: string;
  discipline?: string;
}

export interface EventSchemaOptions {
  name?: string;
  slug?: string;
  startDate?: string;
  endDate?: string;
  eventStatus?: "EventScheduled" | "EventPostponed" | "EventCancelled" | "EventCompleted";
  description?: string;
  competitors?: BoutCompetitor[];
}

/**
 * SportsEvent schema for BFC events (defaulting to BFC 2026)
 */
export function getSportsEventSchema(options?: EventSchemaOptions) {
  const eventName = options?.name || "Battle For Champions 2026 (BFC 2026)";
  const eventSlug = options?.slug || "bfc-2026";
  const eventUrl = `${BASE_URL}/events/${eventSlug}`;
  const startDate = options?.startDate || "2026-06-27T17:00:00+04:00";
  const endDate = options?.endDate || "2026-06-27T23:30:00+04:00";
  const status = options?.eventStatus || "EventScheduled";

  const performerList = (options?.competitors && options.competitors.length > 0)
    ? options.competitors.map((c) => ({
        "@type": "Person",
        name: c.name,
      }))
    : [
        { "@type": "Person", name: "Tyrese Ward" },
        { "@type": "Person", name: "Darius Drake" },
        { "@type": "Person", name: "Jamahal Hill" },
        { "@type": "Person", name: "Kevin Holland" },
        { "@type": "Person", name: "Mateo Vargas" },
        { "@type": "Person", name: "Noah Blake" },
        { "@type": "Person", name: "Marcus Cole" },
        { "@type": "Person", name: "Damian Novak" },
        { "@type": "Person", name: "Leo Silva" },
        { "@type": "Person", name: "Max Donovan" },
      ];

  return {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    "@id": `${eventUrl}#event`,
    name: eventName,
    alternateName: "BFC 2026",
    description:
      options?.description ||
      "Mauritius' premier combat sports event featuring championship bouts in Mixed Martial Arts (MMA), Muay Thai, and Brazilian Jiu-Jitsu (BJJ) at Phoenix Gymnasium. Sanctioned by GAMMA Mauritius and MBJJF.",
    url: eventUrl,
    image: [DEFAULT_OG_IMAGE],
    startDate,
    endDate,
    eventStatus: `https://schema.org/${status}`,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "Phoenix Gymnasium",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Independence Avenue",
        addressLocality: "Phoenix",
        addressRegion: "Plaines Wilhems",
        postalCode: "73501", // TODO(content): verify official venue postal code
        addressCountry: "MU",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -20.2833,
        longitude: 57.5,
      },
    },
    organizer: {
      "@id": `${BASE_URL}/#organization`,
    },
    performer: performerList,
    offers: [
      {
        "@type": "Offer",
        name: "General Admission Ticket",
        description: "Standard arena seating for BFC 2026 with full view of the cage and video screens.",
        price: "500", // TODO(content): verify exact General Admission ticket price
        priceCurrency: "MUR",
        availability: "https://schema.org/InStock",
        url: `${BASE_URL}/pricing`,
        validFrom: "2026-01-01T00:00:00+04:00",
      },
      {
        "@type": "Offer",
        name: "Grandstand Reserved Ticket",
        description: "Reserved grandstand seating with elevated cage view.",
        price: "1200", // TODO(content): verify exact Grandstand ticket price
        priceCurrency: "MUR",
        availability: "https://schema.org/InStock",
        url: `${BASE_URL}/pricing`,
        validFrom: "2026-01-01T00:00:00+04:00",
      },
      {
        "@type": "Offer",
        name: "Ringside VIP Experience",
        description: "Ringside proximity, VIP lounge access, and complimentary refreshments.",
        price: "2500", // TODO(content): verify exact VIP ticket price
        priceCurrency: "MUR",
        availability: "https://schema.org/InStock",
        url: `${BASE_URL}/pricing`,
        validFrom: "2026-01-01T00:00:00+04:00",
      },
    ],
  };
}

export interface AthleteData {
  slug: string;
  name: string;
  nickname?: string;
  discipline: string;
  weight: string;
  team: string;
  image?: string;
  bio?: string;
  record?: { w: number; l: number; d: number };
}

/**
 * Person schema for athlete profiles
 */
export function getPersonAthleteSchema(athlete: AthleteData) {
  const athleteUrl = `${BASE_URL}/athletes/${athlete.slug}`;
  const recordString = athlete.record
    ? `${athlete.record.w}-${athlete.record.l}-${athlete.record.d}`
    : undefined;

  let imageUrl = DEFAULT_OG_IMAGE;
  if (athlete.image) {
    imageUrl = athlete.image.startsWith("http")
      ? athlete.image
      : `${BASE_URL}${athlete.image.startsWith("/") ? "" : "/"}${athlete.image}`;
  }

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${athleteUrl}#athlete`,
    name: athlete.name,
    alternateName: athlete.nickname ? `"${athlete.nickname}"` : undefined,
    url: athleteUrl,
    image: imageUrl,
    jobTitle: `Professional Combat Sports Athlete · ${athlete.discipline}`,
    description:
      athlete.bio ||
      `${athlete.name} is a competitive ${athlete.discipline} fighter competing in the ${athlete.weight} division for ${athlete.team} at Battle For Champions (BFC) Mauritius.`,
    affiliation: {
      "@type": "SportsTeam",
      name: athlete.team,
    },
    knowsAbout: [athlete.discipline, "Mixed Martial Arts", "Combat Sports"],
    ...(recordString ? { award: `Professional Record: ${recordString}` } : {}),
  };
}

/**
 * FAQPage schema matching visible FAQ items verbatim
 */
export function getFAQPageSchema(items: { question: string; answer: string }[]) {
  const list = Array.isArray(items) ? items : [];
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/**
 * BreadcrumbList schema
 */
export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${BASE_URL}${item.url.startsWith("/") ? "" : "/"}${item.url}`,
    })),
  };
}

export interface NewsArticleData {
  title: string;
  slug: string;
  datePublished?: string;
  dateModified?: string;
  image?: string;
  excerpt?: string;
  category?: string;
}

/**
 * NewsArticle schema for news and press releases
 */
export function getNewsArticleSchema(post: NewsArticleData) {
  const articleUrl = `${BASE_URL}/news/${post.slug}`;
  let imageUrl = DEFAULT_OG_IMAGE;
  if (post.image) {
    imageUrl = post.image.startsWith("http")
      ? post.image
      : `${BASE_URL}${post.image.startsWith("/") ? "" : "/"}${post.image}`;
  }

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "@id": `${articleUrl}#article`,
    headline: post.title,
    description:
      post.excerpt ||
      `Official Battle For Champions report: ${post.title}. Read the latest news and fight updates from BFC Mauritius.`,
    url: articleUrl,
    image: [imageUrl],
    datePublished: post.datePublished || "2026-06-01T10:00:00+04:00",
    dateModified: post.dateModified || post.datePublished || "2026-06-01T10:00:00+04:00",
    inLanguage: "en-MU",
    author: {
      "@type": "Organization",
      name: "Battle For Champions Editorial Team",
      url: BASE_URL,
    },
    publisher: {
      "@id": `${BASE_URL}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
  };
}

/**
 * VideoObject schema for highlight reels and fight media
 */
export function getVideoObjectSchema(video: {
  title: string;
  description: string;
  thumbnailUrl?: string;
  uploadDate?: string;
  contentUrl?: string;
}) {
  let thumb = DEFAULT_OG_IMAGE;
  if (video.thumbnailUrl) {
    thumb = video.thumbnailUrl.startsWith("http")
      ? video.thumbnailUrl
      : `${BASE_URL}${video.thumbnailUrl.startsWith("/") ? "" : "/"}${video.thumbnailUrl}`;
  }

  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: [thumb],
    uploadDate: video.uploadDate || "2026-06-28T10:00:00+04:00",
    contentUrl: video.contentUrl || `${BASE_URL}/media`,
    embedUrl: video.contentUrl || `${BASE_URL}/media`,
    publisher: {
      "@id": `${BASE_URL}/#organization`,
    },
  };
}

/**
 * ContactPage + ContactPoint schema
 */
export function getContactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${BASE_URL}/contact#webpage`,
    url: `${BASE_URL}/contact`,
    name: "Contact Battle For Champions Mauritius",
    description:
      "Get in touch with BFC organizers for athlete registration, sponsorship inquiries, ticketing assistance, or media accreditation.",
    mainEntity: {
      "@type": "SportsOrganization",
      name: BRAND_NAME,
      url: BASE_URL,
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+230 460 1200",
          email: "management@bfcsports.mu",
          contactType: "customer support and ticketing",
          areaServed: "MU",
          availableLanguage: ["English", "French"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+230 5250 8800",
          email: "press@bfcsports.mu",
          contactType: "press and media accreditation",
          areaServed: "MU",
          availableLanguage: ["English", "French"],
        },
      ],
    },
  };
}

/**
 * AboutPage schema connecting entity to organization
 */
export function getAboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${BASE_URL}/about#webpage`,
    url: `${BASE_URL}/about`,
    name: "About Battle For Champions (BFC) Mauritius",
    description:
      "Battle For Champions (BFC) is Mauritius' premier combat sports promotion, governing championship events in Mixed Martial Arts (MMA), Muay Thai, and Brazilian Jiu-Jitsu (BJJ) sanctioned by GAMMA Mauritius & MBJJF.",
    mainEntity: {
      "@id": `${BASE_URL}/#organization`,
    },
  };
}

/**
 * CollectionPage + ItemList schema for Athletes Roster
 */
export function getAthletesCollectionSchema(
  athletesList: Array<{
    slug: string;
    name: string;
    nickname?: string;
    discipline: string;
    weight: string;
    team: string;
    image?: string;
    record?: { w: number; l: number; d: number };
  }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${BASE_URL}/athletes#webpage`,
    url: `${BASE_URL}/athletes`,
    name: "Battle For Champions Official Athlete Roster",
    description:
      "Official fighter directory of Battle For Champions Mauritius. Explore athlete records, disciplines, weight classes, and fight teams.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: athletesList.map((a, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Person",
          name: a.name,
          alternateName: a.nickname ? `"${a.nickname}"` : undefined,
          url: `${BASE_URL}/athletes/${a.slug}`,
          image: a.image?.startsWith("http")
            ? a.image
            : `${BASE_URL}${a.image?.startsWith("/") ? "" : "/"}${a.image || "assets/og-image.jpg"}`,
          jobTitle: `Professional Combat Athlete · ${a.discipline} (${a.weight})`,
          affiliation: {
            "@type": "SportsTeam",
            name: a.team,
          },
          ...(a.record
            ? { award: `Record: ${a.record.w}-${a.record.l}-${a.record.d}` }
            : {}),
        },
      })),
    },
  };
}

/**
 * ItemList schema for Division Rankings
 */
export function getDivisionRankingsSchema(
  rankingsList: Array<{ title: string; list: string[] }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${BASE_URL}/rankings#webpage`,
    url: `${BASE_URL}/rankings`,
    name: "Official BFC Fighter Rankings & Standings Mauritius",
    description:
      "Official division leaderboards across Men's MMA, Women's MMA, Brazilian Jiu-Jitsu, and Muay Thai at Battle For Champions Mauritius.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: rankingsList.map((r, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: r.title,
        description: `Official championship division standings for ${r.title}`,
        item: {
          "@type": "ItemList",
          name: `${r.title} Rankings`,
          itemListElement: r.list.map((fighterName, rankIdx) => ({
            "@type": "ListItem",
            position: rankIdx + 1,
            name: fighterName,
          })),
        },
      })),
    },
  };
}

/**
 * SportsEvent + results schema for BFC Results page
 */
export function getEventResultsSchema(
  resultsList: Array<{
    segment: string;
    winner: string;
    loser: string;
    method: string;
    time: string;
    division: string;
  }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    "@id": `${BASE_URL}/results#event-results`,
    name: "Battle For Champions 2026 — Official Bout Results",
    url: `${BASE_URL}/results`,
    eventStatus: "https://schema.org/EventCompleted",
    location: {
      "@type": "Place",
      name: "Phoenix Gymnasium",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Independence Avenue",
        addressLocality: "Phoenix",
        addressCountry: "MU",
      },
    },
    organizer: {
      "@id": `${BASE_URL}/#organization`,
    },
    subEvent: resultsList.map((r) => ({
      "@type": "SportsEvent",
      name: `${r.winner} vs ${r.loser} (${r.segment})`,
      description: `Result: ${r.winner} defeated ${r.loser} via ${r.method} (${r.time}) in ${r.division}.`,
      competitor: [
        { "@type": "Person", name: r.winner },
        { "@type": "Person", name: r.loser },
      ],
      award: `Winner: ${r.winner} (${r.method})`,
    })),
  };
}

/**
 * Product Collection schema for BFC Official Fight Store
 */
export function getShopCollectionSchema() {
  const products = [
    {
      name: "BFC 2026 Official Walkout Tee",
      description:
        "Heavyweight 240 GSM combed cotton. Athletic tailored cut with distressed championship back typography.",
      price: "1500",
      sku: "BFC-DROP01-TEE",
      image: `${BASE_URL}/assets/bfc-news-1.jpg`,
    },
    {
      name: "Hexagon Armor Compression Rashguard",
      description:
        "Thermal-regulating 4-way stretch fabric with silicone anti-slip waistband. MBJJF / IBJJF competition legal.",
      price: "2200",
      sku: "BFC-DROP01-RASHGUARD",
      image: `${BASE_URL}/assets/bfc-training.jpg`,
    },
    {
      name: "Apex Hybrid Fight Shorts",
      description:
        "Ultra-light ripstop shell with reinforced high side slits for maximum kick mobility and grappling freedom.",
      price: "1800",
      sku: "BFC-DROP01-SHORTS",
      image: `${BASE_URL}/assets/bfc-news-2.jpg`,
    },
  ];

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${BASE_URL}/shop#webpage`,
    url: `${BASE_URL}/shop`,
    name: "Battle For Champions Official Fight Store — Drop 01",
    description:
      "Official Battle For Champions fightwear collection: walkout tees, IBJJF-approved compression rashguards, and hybrid fight shorts.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((prod, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Product",
          name: prod.name,
          description: prod.description,
          image: [prod.image],
          sku: prod.sku,
          brand: {
            "@type": "Brand",
            name: BRAND_SHORT,
          },
          offers: {
            "@type": "Offer",
            price: prod.price,
            priceCurrency: "MUR",
            availability: "https://schema.org/PreOrder",
            url: `${BASE_URL}/shop`,
            seller: {
              "@id": `${BASE_URL}/#organization`,
            },
          },
        },
      })),
    },
  };
}

/**
 * CollectionPage + ItemList schema for News Articles Feed
 */
export function getNewsCollectionSchema(
  articlesList: Array<{
    title: string;
    slug: string;
    excerpt?: string;
    category?: string;
    date?: string;
    image?: string;
  }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${BASE_URL}/news#webpage`,
    url: `${BASE_URL}/news`,
    name: "Battle For Champions Official News & Bulletins",
    description:
      "Official combat sports news, fight announcements, fighter interviews, and tournament bulletins from BFC Mauritius.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: articlesList.map((article, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "NewsArticle",
          headline: article.title,
          url: `${BASE_URL}/news/${article.slug}`,
          description: article.excerpt || article.title,
          image: article.image?.startsWith("http")
            ? [article.image]
            : [
                `${BASE_URL}${article.image?.startsWith("/") ? "" : "/"}${
                  article.image || "assets/og-image.jpg"
                }`,
              ],
        },
      })),
    },
  };
}
export function getPartnersItemListSchema(
  partnersList: Array<{ name: string; category?: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${BASE_URL}/partners#webpage`,
    url: `${BASE_URL}/partners`,
    name: "Official Partners, Federations & Sponsors | Battle For Champions",
    description:
      "Corporate sponsors, international federation sanctioning bodies, and gym alliances partnering with Battle For Champions Mauritius.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: partnersList.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "SportsOrganization",
          name: p.name,
          description: `${p.name} — ${p.category || "Official Partner"} of Battle For Champions Mauritius`,
        },
      })),
    },
  };
}

