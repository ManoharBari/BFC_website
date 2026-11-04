import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { createClient } from "next-sanity";

function getAuthToken() {
  try {
    const configPath = path.join(os.homedir(), ".config", "sanity", "config.json");
    if (fs.existsSync(configPath)) {
      const cfg = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      return cfg.authToken;
    }
  } catch (e) {
    console.error("Error reading token:", e.message);
  }
  return null;
}

const token = getAuthToken();
if (!token) {
  console.error("❌ No Sanity auth token found in ~/.config/sanity/config.json");
  process.exit(1);
}

const client = createClient({
  projectId: "3stq5epp",
  dataset: "production",
  apiVersion: "2025-08-15",
  useCdn: false,
  token,
});

const athletesData = [
  { slug: "athlete-a", name: "Tyrese Ward", nickname: "The Vanguard", team: "Team Alpha", discipline: "MMA", weightClass: "Lightweight", record: { wins: 8, losses: 1, draws: 0, kos: 3, submissions: 5, decisions: 0 }, bio: "A relentless pressure fighter known for suffocating grappling and a never-quit mindset.", highlights: ["National MMA champion 2025", "5 wins by submission"], appearances: ["BFC 2026 — Main Event"] },
  { slug: "athlete-b", name: "Darius Drake", nickname: "Stone Fist", team: "Team Bravo", discipline: "MMA", weightClass: "Lightweight", record: { wins: 7, losses: 2, draws: 0, kos: 4, submissions: 1, decisions: 2 }, bio: "A heavy-handed striker with knockout power in both hands and a sharp counter game.", highlights: ["4 knockout wins", "Regional striking champion"], appearances: ["BFC 2026 — Main Event"] },
  { slug: "athlete-c", name: "Jamahal Hill", nickname: "Sweet Dreams", team: "Team Charlie", discipline: "MMA", weightClass: "Welterweight", record: { wins: 9, losses: 1, draws: 0, kos: 5, submissions: 2, decisions: 2 }, bio: "Calm under pressure and technical everywhere, with a strong wrestling base.", highlights: ["9-fight career", "Wrestling national medallist"], appearances: ["BFC 2026 — Co-Main Event"] },
  { slug: "athlete-d", name: "Kevin Holland", nickname: "Trailblazer", team: "Team Delta", discipline: "Muay Thai", weightClass: "Welterweight", record: { wins: 6, losses: 2, draws: 1, kos: 4, submissions: 0, decisions: 2 }, bio: "A Muay Thai specialist with brutal clinch work and a lethal kicking game.", highlights: ["Muay Thai national title 2024"], appearances: ["BFC 2026 — Co-Main Event"] },
  { slug: "mateo-vargas", name: "Mateo Vargas", nickname: "El Matador", team: "Team Apex", discipline: "MMA", weightClass: "Middleweight", record: { wins: 10, losses: 2, draws: 0, kos: 6, submissions: 2, decisions: 2 }, bio: "Aggressive striker with surgical boxing combinations and devastating low leg kicks.", highlights: ["Regional title holder", "6 KOs"], appearances: ["BFC 2026 — Featured Bout"] },
  { slug: "noah-blake", name: "Noah Blake", nickname: "Iron Clad", team: "Titan Gym", discipline: "MMA", weightClass: "Lightweight", record: { wins: 11, losses: 3, draws: 0, kos: 4, submissions: 5, decisions: 2 }, bio: "Former national collegiate wrestling champion turned high-output MMA grappler.", highlights: ["Top ranked contender", "Undefeated at home"], appearances: ["BFC 2026 — Featured Bout"] },
  { slug: "marcus-cole", name: "Marcus Cole", nickname: "The Reaper", team: "Strike Force", discipline: "Muay Thai", weightClass: "Featherweight", record: { wins: 8, losses: 2, draws: 0, kos: 5, submissions: 0, decisions: 3 }, bio: "Explosive clinch and elbow technician with terrifying forward pressure.", highlights: ["Muay Thai Grand Prix 2025"], appearances: ["BFC 2026 — Featured Bout"] },
  { slug: "leo-silva", name: "Leo Silva", nickname: "Cobra", team: "Team Bravo", discipline: "MMA", weightClass: "Welterweight", record: { wins: 14, losses: 3, draws: 0, kos: 2, submissions: 9, decisions: 3 }, bio: "Brazilian Jiu-Jitsu black belt with lightning-fast transitions and slick guillotines.", highlights: ["Multiple submission honors"], appearances: ["BFC 2026 — Preliminary Bout"] },
  { slug: "max-donovan", name: "Max Donovan", nickname: "Blitz", team: "Island MMA", discipline: "MMA", weightClass: "Featherweight", record: { wins: 6, losses: 1, draws: 0, kos: 4, submissions: 1, decisions: 1 }, bio: "Young undefeated striking prodigy with exceptional speed and elusive footwork.", highlights: ["Rookie of the Year 2025"], appearances: ["BFC 2026 — Preliminary Bout"] },
  { slug: "damian-novak", name: "Damian Novak", nickname: "Warlock", team: "Team Alpha", discipline: "MMA", weightClass: "Middleweight", record: { wins: 9, losses: 2, draws: 0, kos: 3, submissions: 4, decisions: 2 }, bio: "Physically dominant grappler who controls the cage apron with suffocating pressure.", highlights: ["National Sambo champion"], appearances: ["BFC 2026 — Preliminary Bout"] },
  { slug: "viktor-dragunov", name: "Viktor Dragunov", nickname: "Titan", team: "Kilo Gym", discipline: "MMA", weightClass: "Heavyweight", record: { wins: 12, losses: 4, draws: 0, kos: 9, submissions: 1, decisions: 2 }, bio: "Veteran slugger with one-punch knockout capability in both hands.", highlights: ["Heavyweight tournament winner"], appearances: ["BFC 2026 — Preliminary Bout"] },
  { slug: "john-mortem", name: "John Mortem", nickname: "Grim", team: "Shadow Camp", discipline: "MMA", weightClass: "Lightweight", record: { wins: 13, losses: 2, draws: 0, kos: 7, submissions: 4, decisions: 2 }, bio: "Seasoned veteran who dictates fight tempo and dissects defensive openings.", highlights: ["Main Event champion 2025"], appearances: ["BFC 2026 — Main Event"] },
];

async function syncAll() {
  console.log("🚀 Starting Sanity CMS Sync...");

  // 1. Athletes
  console.log("1. Syncing Athletes...");
  const athleteMap = {}; // slug -> _id
  for (const a of athletesData) {
    const existing = await client.fetch('*[_type == "athlete" && slug.current == $slug][0]', { slug: a.slug });
    if (existing) {
      await client.patch(existing._id).set({
        name: a.name,
        nickname: a.nickname,
        team: a.team,
        discipline: a.discipline,
        weightClass: a.weightClass,
        record: a.record,
        bio: a.bio,
        highlights: a.highlights,
        appearances: a.appearances,
      }).commit();
      athleteMap[a.slug] = existing._id;
      console.log(`  ✓ Updated athlete: ${a.name} (${existing._id})`);
    } else {
      const created = await client.create({
        _type: "athlete",
        name: a.name,
        slug: { _type: "slug", current: a.slug },
        nickname: a.nickname,
        team: a.team,
        discipline: a.discipline,
        weightClass: a.weightClass,
        status: "Active Contender",
        record: a.record,
        bio: a.bio,
        highlights: a.highlights,
        appearances: a.appearances,
      });
      athleteMap[a.slug] = created._id;
      console.log(`  + Created athlete: ${a.name} (${created._id})`);
    }
  }

  // 2. Event
  console.log("\n2. Syncing Event (BFC 2026)...");
  let eventDoc = await client.fetch('*[_type == "event" && slug.current == "bfc-2026"][0]');
  if (!eventDoc) {
    eventDoc = await client.fetch('*[_type == "event"][0]');
  }

  const eventPayload = {
    name: "BFC 2026",
    slug: { _type: "slug", current: "bfc-2026" },
    title: "Battle For Champions",
    date: "2026-06-27T17:00:00+04:00",
    dateChip: "27/06",
    venue: "Phoenix Gymnasium, Mauritius",
    doors: "Doors 17:00 · First bout 18:30",
    status: "Upcoming",
    ticketUrl: "/pricing",
    ticketInfo: "General Admission (Rs 500) · Grandstand (Rs 1,200) · Ringside VIP (Rs 2,500)",
    description: "Mauritius' premier combat championship bringing together elite MMA, Muay Thai, and BJJ competitors at Phoenix Gymnasium.",
  };

  let eventId;
  if (eventDoc) {
    await client.patch(eventDoc._id).set(eventPayload).commit();
    eventId = eventDoc._id;
    console.log(`  ✓ Updated event: BFC 2026 (${eventId})`);
  } else {
    const createdEvent = await client.create({ _type: "event", ...eventPayload });
    eventId = createdEvent._id;
    console.log(`  + Created event: BFC 2026 (${eventId})`);
  }

  // 3. Bouts
  console.log("\n3. Syncing Bouts...");
  const boutsData = [
    { segment: "Main Event", order: 1, left: "athlete-a", right: "athlete-b", weightClass: "Lightweight (70 kg)", division: "Men's Pro", discipline: "MMA", titleFight: true, championshipTitle: "BFC Lightweight Championship", rounds: "5 Rounds · 5 Mins" },
    { segment: "Co-Main Event", order: 2, left: "athlete-c", right: "athlete-d", weightClass: "Welterweight (77 kg)", division: "Men's Pro", discipline: "MMA", titleFight: false, rounds: "3 Rounds · 5 Mins" },
    { segment: "Featured Bouts", order: 3, left: "mateo-vargas", right: "noah-blake", weightClass: "Featherweight (66 kg)", division: "Men's Pro", discipline: "MMA", titleFight: false, rounds: "3 Rounds · 5 Mins" },
    { segment: "Featured Bouts", order: 4, left: "marcus-cole", right: "damian-novak", weightClass: "Middleweight (84 kg)", division: "Men's Pro", discipline: "Muay Thai", titleFight: false, rounds: "3 Rounds · 3 Mins" },
    { segment: "Preliminary Bouts", order: 5, left: "leo-silva", right: "max-donovan", weightClass: "Bantamweight (61 kg)", division: "Amateur", discipline: "MMA", titleFight: false, rounds: "3 Rounds · 3 Mins" },
    { segment: "Preliminary Bouts", order: 6, left: "viktor-dragunov", right: "john-mortem", weightClass: "Strawweight (52 kg)", division: "Men's Pro", discipline: "MMA", titleFight: false, rounds: "3 Rounds · 5 Mins" },
    { segment: "BJJ Super Fight", order: 7, left: "leo-silva", right: "damian-novak", weightClass: "Absolute", division: "Black Belt", discipline: "Brazilian Jiu-Jitsu", titleFight: false, rounds: "1 Round · 10 Mins (Sub Only)" },
  ];

  for (const b of boutsData) {
    const existing = await client.fetch('*[_type == "bout" && order == $order][0]', { order: b.order });
    const boutPayload = {
      event: { _type: "reference", _ref: eventId },
      segment: b.segment,
      order: b.order,
      fighterA: { _type: "reference", _ref: athleteMap[b.left] },
      fighterB: { _type: "reference", _ref: athleteMap[b.right] },
      weightClass: b.weightClass,
      division: b.division,
      discipline: b.discipline,
      titleFight: b.titleFight,
      championshipTitle: b.championshipTitle,
      rounds: b.rounds,
    };
    if (existing) {
      await client.patch(existing._id).set(boutPayload).commit();
      console.log(`  ✓ Updated Bout #${b.order}: ${b.segment}`);
    } else {
      await client.create({ _type: "bout", ...boutPayload });
      console.log(`  + Created Bout #${b.order}: ${b.segment}`);
    }
  }

  // 4. Results
  console.log("\n4. Syncing Fight Results...");
  const resultsData = [
    { segment: "Main Event", division: "Lightweight · MMA", winner: "athlete-a", loser: "athlete-b", method: "Submission (Rear-naked choke)", round: "R2", time: "3:14" },
    { segment: "Co-Main Event", division: "Welterweight · MMA", winner: "athlete-c", loser: "athlete-d", method: "Decision (Unanimous)", round: "R3", time: "5:00" },
    { segment: "Featured Bout", division: "Featherweight · MMA", winner: "mateo-vargas", loser: "noah-blake", method: "TKO (Punches)", round: "R1", time: "4:02" },
    { segment: "BJJ Super Fight", division: "Absolute · Black Belt", winner: "leo-silva", loser: "damian-novak", method: "Submission (Armbar)", round: "R1", time: "7:41" },
  ];

  for (const r of resultsData) {
    const existing = await client.fetch('*[_type == "fightResult" && segment == $seg][0]', { seg: r.segment });
    const payload = {
      event: { _type: "reference", _ref: eventId },
      segment: r.segment,
      division: r.division,
      winner: { _type: "reference", _ref: athleteMap[r.winner] },
      loser: { _type: "reference", _ref: athleteMap[r.loser] },
      method: r.method,
      round: r.round,
      time: r.time,
    };
    if (existing) {
      await client.patch(existing._id).set(payload).commit();
      console.log(`  ✓ Updated Result: ${r.segment}`);
    } else {
      await client.create({ _type: "fightResult", ...payload });
      console.log(`  + Created Result: ${r.segment}`);
    }
  }

  // 5. Ranking Tables
  console.log("\n5. Syncing Ranking Tables...");
  const rankingsData = [
    {
      division: "LIGHTWEIGHT",
      weightClass: "155 LBS · 70.3 KG",
      order: 1,
      champion: "athlete-a",
      fighters: [
        { pos: 1, athlete: "athlete-b", played: 9, win: 7, loss: 2, draw: 0, pts: 21 },
        { pos: 2, athlete: "noah-blake", played: 14, win: 11, loss: 3, draw: 0, pts: 33 },
        { pos: 3, athlete: "john-mortem", played: 15, win: 13, loss: 2, draw: 0, pts: 39 },
      ],
    },
    {
      division: "WELTERWEIGHT",
      weightClass: "170 LBS · 77.1 KG",
      order: 2,
      champion: "athlete-c",
      fighters: [
        { pos: 1, athlete: "athlete-d", played: 9, win: 6, loss: 2, draw: 1, pts: 19 },
        { pos: 2, athlete: "leo-silva", played: 17, win: 14, loss: 3, draw: 0, pts: 42 },
      ],
    },
    {
      division: "BJJ ABSOLUTE",
      weightClass: "OPEN WEIGHT",
      order: 3,
      champion: "leo-silva",
      fighters: [
        { pos: 1, athlete: "damian-novak", played: 11, win: 9, loss: 2, draw: 0, pts: 27 },
        { pos: 2, athlete: "athlete-a", played: 9, win: 8, loss: 1, draw: 0, pts: 24 },
      ],
    },
  ];

  for (const rk of rankingsData) {
    const existing = await client.fetch('*[_type == "rankingTable" && division == $div][0]', { div: rk.division });
    const payload = {
      division: rk.division,
      weightClass: rk.weightClass,
      order: rk.order,
      champion: { _type: "reference", _ref: athleteMap[rk.champion] },
      fighters: rk.fighters.map((f) => ({
        _type: "object",
        _key: `${rk.division}-${f.pos}`,
        pos: f.pos,
        athlete: { _type: "reference", _ref: athleteMap[f.athlete] },
        played: f.played,
        win: f.win,
        loss: f.loss,
        draw: f.draw,
        pts: f.pts,
      })),
    };
    if (existing) {
      await client.patch(existing._id).set(payload).commit();
      console.log(`  ✓ Updated Ranking Table: ${rk.division}`);
    } else {
      await client.create({ _type: "rankingTable", ...payload });
      console.log(`  + Created Ranking Table: ${rk.division}`);
    }
  }

  // 6. Media Items
  console.log("\n6. Syncing Media Items...");
  const mediaData = [
    { title: "BFC 2026 Official Highlights", type: "video", category: "Highlights", date: "June 28, 2026", videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", description: "All the knockout finishes and championship submissions from BFC 2026.", featured: true },
    { title: "Fight Night Gallery", type: "image", category: "Combat", date: "June 27, 2026", description: "Ringside action photography from Phoenix Gymnasium.", photoCount: 42, featured: false },
    { title: "Athlete Moments", type: "image", category: "Fighter", date: "June 27, 2026", description: "Backstage emotion, locker room preparation, and belt ceremonies.", photoCount: 28, featured: false },
    { title: "Behind the Scenes at BFC", type: "video", category: "Behind the Scenes", date: "June 26, 2026", videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", description: "Pre-fight weigh-ins, rules meeting, and locker room prep.", featured: false },
  ];

  for (const m of mediaData) {
    const existing = await client.fetch('*[_type == "mediaItem" && title == $t][0]', { t: m.title });
    const payload = {
      title: m.title,
      slug: { _type: "slug", current: m.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") },
      type: m.type,
      category: m.category,
      date: m.date,
      description: m.description,
      featured: m.featured,
      ...(m.videoUrl ? { videoUrl: m.videoUrl } : {}),
      ...(m.photoCount ? { photoCount: m.photoCount } : {}),
    };
    if (existing) {
      await client.patch(existing._id).set(payload).commit();
      console.log(`  ✓ Updated Media: ${m.title}`);
    } else {
      await client.create({ _type: "mediaItem", ...payload });
      console.log(`  + Created Media: ${m.title}`);
    }
  }

  // 7. Partners
  console.log("\n7. Syncing Partners...");
  const partnersData = [
    { name: "GAMMA Mauritius", tier: "Federation", description: "Official national MMA sanctioning body." },
    { name: "MBJJF", tier: "Federation", description: "Mauritius Brazilian Jiu-Jitsu Federation." },
    { name: "Iron Fist Gym", tier: "Main Event Partner", description: "Premier combat training academy." },
    { name: "Titan Academy", tier: "Main Event Partner", description: "Championship martial arts center." },
    { name: "Champions Club", tier: "Elite Partner", description: "Official VIP hospitality partner." },
    { name: "Warrior's Den", tier: "Elite Partner", description: "Combat sports apparel and fight gear." },
    { name: "Fight TV", tier: "Official Supplier", description: "Official broadcast and streaming provider." },
    { name: "Island Press", tier: "Official Supplier", description: "Print and digital media partner." },
  ];

  for (const p of partnersData) {
    const existing = await client.fetch('*[_type == "partner" && name == $n][0]', { n: p.name });
    const payload = {
      name: p.name,
      tier: p.tier,
      description: p.description,
    };
    if (existing) {
      await client.patch(existing._id).set(payload).commit();
      console.log(`  ✓ Updated Partner: ${p.name}`);
    } else {
      await client.create({ _type: "partner", ...payload });
      console.log(`  + Created Partner: ${p.name}`);
    }
  }

  console.log("\n🎉 Sanity CMS Sync completed successfully!");
}

syncAll().catch((err) => {
  console.error("❌ Sync Error:", err);
  process.exit(1);
});

