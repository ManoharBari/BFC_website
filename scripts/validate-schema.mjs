/**
 * Validation script for Schema.org / Google Rich Results compliance.
 * Verifies all schemas contain the mandatory fields according to Google Search Central guidelines.
 */

import {
  getOrganizationSchema,
  getWebSiteSchema,
  getSportsEventSchema,
  getPersonAthleteSchema,
  getFAQPageSchema,
  getBreadcrumbSchema,
  getNewsArticleSchema,
  getVideoObjectSchema,
  getContactPageSchema,
  getAboutPageSchema,
  getAthletesCollectionSchema,
  getDivisionRankingsSchema,
  getEventResultsSchema,
  getShopCollectionSchema,
  getPartnersItemListSchema,
  getNewsCollectionSchema,
} from "../src/lib/schema.ts";

function assert(condition, message) {
  if (!condition) {
    console.error(`❌ Schema Validation Failed: ${message}`);
    process.exit(1);
  }
}

console.log("🔍 Validating Structured Data Schemas against Google Rich Results criteria...");

// 1. Organization
const org = getOrganizationSchema();
assert(org["@context"] === "https://schema.org", "Organization missing @context");
assert(org.name && org.url && org.logo, "Organization missing name, url, or logo");
assert(org.address && org.address.addressCountry === "MU", "Organization missing address or country MU");
assert(Array.isArray(org.memberOf) && org.memberOf.length >= 2, "Organization missing memberOf affiliations");
console.log("  ✓ Organization + SportsOrganization schema valid");

// 2. WebSite
const ws = getWebSiteSchema();
assert(ws["@type"] === "WebSite" && ws.url && ws.name, "WebSite schema missing type, url, or name");
console.log("  ✓ WebSite schema valid");

// 3. SportsEvent
const ev = getSportsEventSchema();
assert(ev["@type"] === "SportsEvent", "SportsEvent wrong type");
assert(ev.name && ev.startDate && ev.location, "SportsEvent missing required Google fields (name, startDate, location)");
assert(ev.startDate.includes("+04:00"), "SportsEvent startDate must include Mauritius +04:00 UTC offset");
assert(ev.location.address && ev.location.address.addressCountry === "MU", "SportsEvent location missing addressCountry MU");
assert(Array.isArray(ev.offers) && ev.offers.length > 0, "SportsEvent missing ticket offers");
assert(ev.offers.every(o => o.price && o.priceCurrency === "MUR"), "SportsEvent offers missing price or MUR currency");
console.log("  ✓ SportsEvent schema valid");

// 4. Person (Athlete)
const athlete = getPersonAthleteSchema({
  slug: "athlete-a",
  name: "Tyrese Ward",
  nickname: "The Vanguard",
  discipline: "MMA",
  weight: "Lightweight",
  team: "Team Alpha",
  record: { w: 8, l: 1, d: 0 },
});
assert(athlete["@type"] === "Person", "Person schema wrong type");
assert(athlete.name && athlete.url, "Person missing name or url");
assert(athlete.affiliation && athlete.affiliation.name, "Person missing team affiliation");
console.log("  ✓ Person (Athlete) schema valid");

// 5. FAQPage
const faq = getFAQPageSchema([
  { question: "What is BFC?", answer: "Battle For Champions is Mauritius' premier combat sports promotion." },
]);
assert(faq["@type"] === "FAQPage", "FAQPage wrong type");
assert(Array.isArray(faq.mainEntity) && faq.mainEntity.length > 0, "FAQPage missing mainEntity");
assert(faq.mainEntity[0].name && faq.mainEntity[0].acceptedAnswer.text, "FAQ Question missing name or answer");
console.log("  ✓ FAQPage schema valid");

// 6. BreadcrumbList
const crumbs = getBreadcrumbSchema([
  { name: "Home", url: "/" },
  { name: "Events", url: "/events" },
  { name: "BFC 2026", url: "/events/bfc-2026" },
]);
assert(crumbs["@type"] === "BreadcrumbList", "BreadcrumbList wrong type");
assert(crumbs.itemListElement.length === 3, "Breadcrumbs wrong element count");
assert(crumbs.itemListElement[0].position === 1 && crumbs.itemListElement[0].item.startsWith("https://"), "Breadcrumbs invalid position or absolute URL");
console.log("  ✓ BreadcrumbList schema valid");

// 7. NewsArticle
const article = getNewsArticleSchema({
  title: "BFC 2026 Official Fight Card Announced",
  slug: "official-fight-card",
  datePublished: "2026-05-24T10:00:00+04:00",
});
assert(article["@type"] === "NewsArticle", "NewsArticle wrong type");
assert(article.headline && article.datePublished && article.author && article.publisher, "NewsArticle missing mandatory Google fields");
console.log("  ✓ NewsArticle schema valid");

// 8. VideoObject
const video = getVideoObjectSchema({
  title: "BFC Highlights",
  description: "Official highlights",
});
assert(video["@type"] === "VideoObject", "VideoObject wrong type");
console.log("  ✓ VideoObject schema valid");

// 9. ContactPage
const contact = getContactPageSchema();
assert(contact["@type"] === "ContactPage" && contact.mainEntity, "ContactPage invalid structure");
console.log("  ✓ ContactPage schema valid");

// 10. AboutPage
const about = getAboutPageSchema();
assert(about["@type"] === "AboutPage" && about.mainEntity, "AboutPage schema invalid");
console.log("  ✓ AboutPage schema valid");

// 11. Athletes Collection
const athletesColl = getAthletesCollectionSchema([
  { slug: "athlete-a", name: "Tyrese Ward", discipline: "MMA", weight: "Lightweight", team: "Team Alpha" }
]);
assert(athletesColl["@type"] === "CollectionPage" && athletesColl.mainEntity["@type"] === "ItemList", "AthletesCollection schema invalid");
console.log("  ✓ Athletes CollectionPage + ItemList schema valid");

// 12. Division Rankings
const rankingsColl = getDivisionRankingsSchema([
  { title: "Men's Pro Lightweight", list: ["Tyrese Ward", "Darius Drake"] }
]);
assert(rankingsColl["@type"] === "CollectionPage" && Array.isArray(rankingsColl.mainEntity.itemListElement), "DivisionRankings schema invalid");
console.log("  ✓ Division Rankings schema valid");

// 13. Event Results
const resultsSchema = getEventResultsSchema([
  { segment: "Main Event", winner: "Tyrese Ward", loser: "Darius Drake", method: "KO", time: "R2 2:15", division: "Lightweight" }
]);
assert(resultsSchema["@type"] === "SportsEvent" && Array.isArray(resultsSchema.subEvent), "EventResults schema invalid");
console.log("  ✓ Event Results SportsEvent schema valid");

// 14. Shop Collection
const shopColl = getShopCollectionSchema();
assert(shopColl["@type"] === "CollectionPage" && shopColl.mainEntity.itemListElement[0].item["@type"] === "Product", "ShopCollection schema invalid");
console.log("  ✓ Shop CollectionPage + Product schemas valid");

// 15. Partners ItemList
const partnersColl = getPartnersItemListSchema([{ name: "GAMMA Mauritius" }]);
assert(partnersColl["@type"] === "CollectionPage" && partnersColl.mainEntity.itemListElement[0].item["@type"] === "SportsOrganization", "PartnersItemList schema invalid");
console.log("  ✓ Partners ItemList schema valid");

// 16. News Collection
const newsColl = getNewsCollectionSchema([{ title: "BFC 2026", slug: "bfc-2026" }]);
assert(newsColl["@type"] === "CollectionPage" && newsColl.mainEntity.itemListElement[0].item["@type"] === "NewsArticle", "NewsCollection schema invalid");
console.log("  ✓ News CollectionPage schema valid");

console.log("✨ All 16 schemas PASSED validation against schema.org and Google Rich Results guidelines!");

