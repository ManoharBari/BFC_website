import React from "react";
import type { StaticImageData } from "next/image";
import { Dumbbell, Flame, Medal, Shield, Swords, Trophy, Tv, Handshake } from "lucide-react";
import heroImageImport from "@/assets/bfc-hero.jpg";
import heroMobileImageImport from "@/assets/bfc-hero-mobile.jpg";
import actionImageImport from "@/assets/bfc-action.jpg";
import trainingImageImport from "@/assets/bfc-training.jpg";
import newsImage1Import from "@/assets/bfc-news-1.jpg";
import newsImage2Import from "@/assets/bfc-news-2.jpg";
import fighter1Import from "@/assets/bfc-fighter-1.png";
import fighter2Import from "@/assets/bfc-fighter-2.png";
import fighter3Import from "@/assets/bfc-fighter-3.png";
import fighter4Import from "@/assets/bfc-fighter-4.png";

const getSrc = (img: string | StaticImageData): string =>
  typeof img === "object" && img !== null && "src" in img ? img.src : String(img);

export const heroImage = getSrc(heroImageImport);
export const heroMobileImage = getSrc(heroMobileImageImport);
export const actionImage = getSrc(actionImageImport);
export const trainingImage = getSrc(trainingImageImport);
export const newsImage1 = getSrc(newsImage1Import);
export const newsImage2 = getSrc(newsImage2Import);
export const fighter1 = getSrc(fighter1Import);
export const fighter2 = getSrc(fighter2Import);
export const fighter3 = getSrc(fighter3Import);
export const fighter4 = getSrc(fighter4Import);

export const images = {
  heroImage,
  heroMobileImage,
  actionImage,
  trainingImage,
  newsImage1,
  newsImage2,
  fighter1,
  fighter2,
  fighter3,
  fighter4,
};

export const event = {
  name: "BFC 2026",
  title: "Battle For Champions",
  date: "27 June 2026",
  dateChip: "27/06",
  venue: "Phoenix Gymnasium, Mauritius",
  doors: "Doors 17:00 · First bout 18:30",
};

export type Segment = "Main Event" | "Co-Main Event" | "Featured Bouts" | "Preliminary Bouts" | "BJJ Super Fight";

export const bouts = [
  { segment: "Main Event" as Segment, left: "Tyrese Ward", right: "Darius Drake", leftTeam: "Team Alpha", rightTeam: "Team Bravo", weight: "Lightweight (70 kg)", division: "Men's Pro", discipline: "MMA", result: "Tyrese Ward won by Submission (R2)", leftImg: fighter1, rightImg: fighter2 },
  { segment: "Co-Main Event" as Segment, left: "Jamahal Hill", right: "Kevin Holland", leftTeam: "Team Charlie", rightTeam: "Team Delta", weight: "Welterweight (77 kg)", division: "Men's Pro", discipline: "MMA", result: "Jamahal Hill won by Decision", leftImg: fighter3, rightImg: fighter4 },
  { segment: "Featured Bouts" as Segment, left: "Mateo Vargas", right: "Noah Blake", leftTeam: "Team Apex", rightTeam: "Titan Gym", weight: "Featherweight (66 kg)", division: "Men's Pro", discipline: "MMA", result: "Pending", leftImg: fighter2, rightImg: fighter3 },
  { segment: "Featured Bouts" as Segment, left: "Marcus Cole", right: "Damian Novak", leftTeam: "Strike Force", rightTeam: "Team Alpha", weight: "Middleweight (84 kg)", division: "Men's Pro", discipline: "Muay Thai", result: "Pending", leftImg: fighter4, rightImg: fighter1 },
  { segment: "Preliminary Bouts" as Segment, left: "Leo Silva", right: "Max Donovan", leftTeam: "Team Bravo", rightTeam: "Island MMA", weight: "Bantamweight (61 kg)", division: "Amateur", discipline: "MMA", result: "Pending", leftImg: fighter1, rightImg: fighter3 },
  { segment: "Preliminary Bouts" as Segment, left: "Viktor Dragunov", right: "John Mortem", leftTeam: "Kilo Gym", rightTeam: "Shadow Camp", weight: "Strawweight (52 kg)", division: "Men's Pro", discipline: "MMA", result: "Pending", leftImg: fighter2, rightImg: fighter4 },
  { segment: "BJJ Super Fight" as Segment, left: "Leo Silva", right: "Damian Novak", leftTeam: "Team Bravo", rightTeam: "Team Alpha", weight: "Absolute", division: "Black Belt", discipline: "Brazilian Jiu-Jitsu", result: "Pending", leftImg: fighter3, rightImg: fighter2 },
];
export type Bout = (typeof bouts)[number];
export const segments: Segment[] = ["Main Event", "Co-Main Event", "Featured Bouts", "Preliminary Bouts", "BJJ Super Fight"];

export const athletes = [
  { slug: "athlete-a", name: "Tyrese Ward", nickname: "The Vanguard", team: "Team Alpha", discipline: "MMA", weight: "Lightweight", record: { w: 8, l: 1, d: 0 }, image: fighter1, bio: "A relentless pressure fighter known for suffocating grappling and a never-quit mindset.", highlights: ["National MMA champion 2025", "5 wins by submission"], appearances: ["BFC 2026 — Main Event"] },
  { slug: "athlete-b", name: "Darius Drake", nickname: "Stone Fist", team: "Team Bravo", discipline: "MMA", weight: "Lightweight", record: { w: 7, l: 2, d: 0 }, image: fighter2, bio: "A heavy-handed striker with knockout power in both hands and a sharp counter game.", highlights: ["4 knockout wins", "Regional striking champion"], appearances: ["BFC 2026 — Main Event"] },
  { slug: "athlete-c", name: "Jamahal Hill", nickname: "Sweet Dreams", team: "Team Charlie", discipline: "MMA", weight: "Welterweight", record: { w: 9, l: 1, d: 0 }, image: fighter3, bio: "Calm under pressure and technical everywhere, with a strong wrestling base.", highlights: ["9-fight career", "Wrestling national medallist"], appearances: ["BFC 2026 — Co-Main Event"] },
  { slug: "athlete-d", name: "Kevin Holland", nickname: "Trailblazer", team: "Team Delta", discipline: "Muay Thai", weight: "Welterweight", record: { w: 6, l: 2, d: 1 }, image: fighter4, bio: "A Muay Thai specialist with brutal clinch work and a lethal kicking game.", highlights: ["Muay Thai national title 2024"], appearances: ["BFC 2026 — Co-Main Event"] },
  { slug: "mateo-vargas", name: "Mateo Vargas", nickname: "El Matador", team: "Team Apex", discipline: "MMA", weight: "Middleweight", record: { w: 10, l: 2, d: 0 }, image: fighter2, bio: "Aggressive striker with surgical boxing combinations and devastating low leg kicks.", highlights: ["Regional title holder", "6 KOs"], appearances: ["BFC 2026 — Featured Bout"] },
  { slug: "noah-blake", name: "Noah Blake", nickname: "Iron Clad", team: "Titan Gym", discipline: "MMA", weight: "Lightweight", record: { w: 11, l: 3, d: 0 }, image: fighter1, bio: "Former national collegiate wrestling champion turned high-output MMA grappler.", highlights: ["Top ranked contender", "Undefeated at home"], appearances: ["BFC 2026 — Featured Bout"] },
  { slug: "marcus-cole", name: "Marcus Cole", nickname: "The Reaper", team: "Strike Force", discipline: "Muay Thai", weight: "Featherweight", record: { w: 8, l: 2, d: 0 }, image: fighter3, bio: "Explosive clinch and elbow technician with terrifying forward pressure.", highlights: ["Muay Thai Grand Prix 2025"], appearances: ["BFC 2026 — Featured Bout"] },
  { slug: "leo-silva", name: "Leo Silva", nickname: "Cobra", team: "Team Bravo", discipline: "MMA", weight: "Welterweight", record: { w: 14, l: 3, d: 0 }, image: fighter4, bio: "Brazilian Jiu-Jitsu black belt with lightning-fast transitions and slick guillotines.", highlights: ["Multiple submission honors"], appearances: ["BFC 2026 — Preliminary Bout"] },
  { slug: "max-donovan", name: "Max Donovan", nickname: "Blitz", team: "Island MMA", discipline: "MMA", weight: "Featherweight", record: { w: 6, l: 1, d: 0 }, image: fighter2, bio: "Young undefeated striking prodigy with exceptional speed and elusive footwork.", highlights: ["Rookie of the Year 2025"], appearances: ["BFC 2026 — Preliminary Bout"] },
  { slug: "damian-novak", name: "Damian Novak", nickname: "Warlock", team: "Team Alpha", discipline: "MMA", weight: "Middleweight", record: { w: 9, l: 2, d: 0 }, image: fighter1, bio: "Physically dominant grappler who controls the cage apron with suffocating pressure.", highlights: ["National Sambo champion"], appearances: ["BFC 2026 — Preliminary Bout"] },
  { slug: "viktor-dragunov", name: "Viktor Dragunov", nickname: "Titan", team: "Kilo Gym", discipline: "MMA", weight: "Heavyweight", record: { w: 12, l: 4, d: 0 }, image: fighter4, bio: "Veteran slugger with one-punch knockout capability in both hands.", highlights: ["Heavyweight tournament winner"], appearances: ["BFC 2026 — Preliminary Bout"] },
  { slug: "john-mortem", name: "John Mortem", nickname: "Grim", team: "Shadow Camp", discipline: "MMA", weight: "Lightweight", record: { w: 13, l: 2, d: 0 }, image: fighter3, bio: "Seasoned veteran who dictates fight tempo and dissects defensive openings.", highlights: ["Main Event champion 2025"], appearances: ["BFC 2026 — Main Event"] },
];
export type Athlete = (typeof athletes)[number];

export const news = [
  { slug: "bfc-2026-all-you-need-to-know", category: "Event", title: "BFC 2026: All You Need to Know", date: "6 June 2026", image: newsImage1 },
  { slug: "official-fight-card", category: "Fight Card", title: "BFC Announces Official Fight Card", date: "24 May 2026", image: actionImage },
  { slug: "meet-the-athletes", category: "Athletes", title: "Meet the Athletes: Tyrese Ward", date: "9 May 2026", image: newsImage2 },
  { slug: "behind-the-scenes", category: "Media", title: "Behind the Scenes at BFC", date: "27 Apr 2026", image: trainingImage },
  { slug: "event-highlights", category: "Highlights", title: "BFC 2026: Event Highlights", date: "28 June 2026", image: heroImage },
  { slug: "champions-crowned", category: "Results", title: "Champions Crowned at BFC 2026", date: "28 June 2026", image: actionImage },
];

export const results = [
  { segment: "Main Event", winner: "Tyrese Ward", loser: "Darius Drake", method: "Submission (Rear-naked choke)", time: "R2 · 3:14", division: "Lightweight · MMA" },
  { segment: "Co-Main Event", winner: "Jamahal Hill", loser: "Kevin Holland", method: "Decision (Unanimous)", time: "R3 · 5:00", division: "Welterweight · MMA" },
  { segment: "Featured Bout", winner: "Mateo Vargas", loser: "Noah Blake", method: "TKO (Punches)", time: "R1 · 4:02", division: "Featherweight · MMA" },
  { segment: "BJJ Super Fight", winner: "Leo Silva", loser: "Damian Novak", method: "Submission (Armbar)", time: "7:41", division: "Absolute · Black Belt" },
];

export const rankings = [
  { title: "Men's MMA", list: ["Tyrese Ward", "Jamahal Hill", "Darius Drake", "Mateo Vargas", "Noah Blake"] },
  { title: "Women's MMA", list: ["Amina Patel", "Sarah Chen", "Elena Rostova", "Kavita Rao", "Chloe Dupont"] },
  { title: "Brazilian Jiu-Jitsu", list: ["Leo Silva", "Damian Novak", "John Mortem", "Viktor Dragunov", "Max Donovan"] },
  { title: "Muay Thai", list: ["Kevin Holland", "Marcus Cole", "Darius Drake", "Noah Blake", "Tyrese Ward"] },
];

export const rankingsHistory = [
  { edition: "BFC 2026", date: "27 June 2026", champions: [["Men's MMA · Lightweight", "Tyrese Ward"], ["Men's MMA · Welterweight", "Jamahal Hill"], ["BJJ · Absolute", "Leo Silva"]] },
  { edition: "BFC 2025", date: "Inaugural edition", champions: [["Men's MMA · Lightweight", "Darius Drake"], ["Muay Thai · Welterweight", "Kevin Holland"], ["BJJ · Absolute", "Damian Novak"]] },
];

export const partners = [
  { name: "MBJJF", type: "Federation", icon: <Shield className="h-6 w-6" /> },
  { name: "GAMMA", type: "Federation", icon: <Swords className="h-6 w-6" /> },
  { name: "Iron Fist Gym", type: "Event partner", icon: <Dumbbell className="h-6 w-6" /> },
  { name: "Titan Academy", type: "Event partner", icon: <Medal className="h-6 w-6" /> },
  { name: "Champions Club", type: "Sponsor", icon: <Trophy className="h-6 w-6" /> },
  { name: "Warrior's Den", type: "Sponsor", icon: <Flame className="h-6 w-6" /> },
  { name: "Fight TV", type: "Media partner", icon: <Tv className="h-6 w-6" /> },
  { name: "Island Press", type: "Media partner", icon: <Handshake className="h-6 w-6" /> },
];

export const mediaItems = [
  { title: "BFC 2026 Official Highlights", kind: "Video", image: actionImage },
  { title: "Fight Night Gallery", kind: "Photos", image: heroImage },
  { title: "Athlete Moments", kind: "Photos", image: newsImage2 },
  { title: "Behind the Scenes", kind: "Video", image: trainingImage },
];

export const products = [
  { name: "BFC 2026 Fight Tee", price: "Rs 890", image: newsImage1 },
  { name: "BFC Rash Guard", price: "Rs 1,650", image: trainingImage },
  { name: "BFC Hoodie", price: "Rs 1,990", image: actionImage },
  { name: "BFC Snapback Cap", price: "Rs 690", image: newsImage2 },
];

export const faqList = [
  {
    id: "item-1",
    question: "What is Battle For Champions (BFC)?",
    answer:
      "Battle For Champions (BFC) is Mauritius' premier combat sports organization, staging elite events in Mixed Martial Arts (MMA), Muay Thai, and Brazilian Jiu-Jitsu (BJJ). Sanctioned by GAMMA Mauritius and the Mauritius Brazilian Jiu-Jitsu Federation (MBJJF), BFC provides high-level athletes from Mauritius and the Indian Ocean with an international-standard championship platform.",
  },
  {
    id: "item-2",
    question: "When and where is BFC 2026 taking place?",
    answer:
      "BFC 2026 takes place on Saturday, 27 June 2026 at the Phoenix Gymnasium in Independence Avenue, Phoenix, Mauritius. Doors open to the public at 17:00, preliminary bouts start at 18:00, and main card championship bouts commence at 18:30. On-site arena parking and food concessions are provided for all attendees.",
  },
  {
    id: "item-3",
    question: "How can I purchase tickets and what are the seating tiers?",
    answer:
      "Tickets can be purchased online through the BFC website pricing portal and authorized ticketing partners in Mauritius. Three tiers are available: General Admission (Rs 500) with elevated bowl seating, Grandstand Reserved (Rs 1,200) with prime cage sightlines, and Ringside VIP (Rs 2,500) featuring floor access, hospitality lounge entry, and walkout proximity.",
  },
  {
    id: "item-4",
    question: "Which combat sports disciplines are featured?",
    answer:
      "BFC features three core martial arts disciplines: Mixed Martial Arts (MMA under unified global rules), Brazilian Jiu-Jitsu (Gi and No-Gi Super Fights under IBJJF guidelines), and professional Muay Thai. Weight divisions span from Strawweight (52 kg) to Heavyweight (120 kg), alongside open-weight Black Belt Absolute submission super fights.",
  },
  {
    id: "item-5",
    question: "How can athletes and fight teams register to compete?",
    answer:
      "Athletes and fight teams can register by submitting verified fight records, medical clearance, and academy credentials through the BFC Athlete Registration portal or by emailing matchmaking@bfcsports.mu. Competitors must represent an accredited combat gym or national martial arts federation and fulfill all pre-fight medical safety requirements prior to matchmaking approval.",
  },
  {
    id: "item-6",
    question: "Where can fans stream live fights and watch replays?",
    answer:
      "Fans can stream live fight broadcasts via official BFC digital broadcast partners and fight passes. Full event replays, round-by-round highlights, and exclusive post-fight fighter interviews are published on the official BFC Media hub at bfcsports.mu/media and on the BFC YouTube channel (@bfcsportsmu) immediately following each event.",
  },
];

export const pricingFaqs = [
  {
    question: "What is Battle For Champions (BFC)?",
    answer:
      "Battle For Champions (BFC) is Mauritius' premier combat sports organization, uniting elite MMA, Muay Thai, and Brazilian Jiu-Jitsu athletes, academies, and promotions under international competition standards.",
  },
  {
    question: "Where can I find match dates and event schedules?",
    answer:
      "All upcoming match schedules, weigh-in details, and fight cards are published on our Events and Fight Card pages, updated in real time as bouts are sanctioned.",
  },
  {
    question: "How can I buy tickets for a BFC event?",
    answer:
      "Tickets can be purchased directly online through our pricing portal or at authorized arena ticket desks at Phoenix Gymnasium, Mauritius.",
  },
  {
    question: "How are fighters selected and scouted in BFC?",
    answer:
      "Fighters are scouted through verified competition records, accredited gym nominations, regional trials, and our Contender series sanctioned by MBJJF and GAMMA.",
  },
  {
    question: "What rules does BFC follow in the cage?",
    answer:
      "BFC adheres to the Unified Rules of Mixed Martial Arts, accredited professional Muay Thai rules, and IBJJF/MBJJF rules for submission grappling.",
  },
  {
    question: "Can fighters from other countries compete in BFC?",
    answer:
      "Yes. BFC regularly hosts international championship bouts welcoming competitors from Reunion, South Africa, Madagascar, Europe, and beyond.",
  },
  {
    question: "Are BFC events available to watch online?",
    answer:
      "Yes. Every BFC championship fight night is broadcast live via our official digital broadcast partners and on-demand streaming portals.",
  },
  {
    question: "How do I apply to fight in BFC?",
    answer:
      "Athletes and gym managers can submit fight records, medical clearances, and coach references through our Contact page under Fighter Inquiries.",
  },
];

