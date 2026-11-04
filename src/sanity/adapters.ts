import {
  athletes as staticAthletes,
  bouts as staticBouts,
  event as staticEvent,
  results as staticResults,
  rankings as staticRankings,
  partners as staticPartners,
  mediaItems as staticMediaItems,
  fighter1,
  fighter2,
  fighter3,
  fighter4,
  actionImage,
  heroImage,
  trainingImage,
  newsImage2,
  type Athlete,
  type Bout,
} from "@/lib/bfc-data";
import { urlFor } from "./image";

const fallbackFighterImages = [fighter1, fighter2, fighter3, fighter4];

export function adaptAthlete(sanityDoc: any, index = 0): Athlete {
  if (!sanityDoc) {
    return staticAthletes[index % staticAthletes.length];
  }

  const slug = sanityDoc.slug?.current || sanityDoc.slug || `athlete-${index + 1}`;
  const staticMatch = staticAthletes.find((a) => a.slug === slug);

  let imageUrl = fallbackFighterImages[index % fallbackFighterImages.length];
  if (sanityDoc.image?.asset?.url) {
    imageUrl = sanityDoc.image.asset.url;
  } else if (sanityDoc.image?.asset) {
    try {
      imageUrl = urlFor(sanityDoc.image).width(768).height(1152).url();
    } catch {
      imageUrl = staticMatch?.image || fallbackFighterImages[index % fallbackFighterImages.length];
    }
  } else if (staticMatch) {
    imageUrl = staticMatch.image;
  }

  const rec = sanityDoc.record;
  const record = {
    w: typeof rec?.wins === "number" ? rec.wins : (typeof rec?.w === "number" ? rec.w : staticMatch?.record.w || 0),
    l: typeof rec?.losses === "number" ? rec.losses : (typeof rec?.l === "number" ? rec.l : staticMatch?.record.l || 0),
    d: typeof rec?.draws === "number" ? rec.draws : (typeof rec?.d === "number" ? rec.d : staticMatch?.record.d || 0),
  };

  return {
    slug,
    name: sanityDoc.name || staticMatch?.name || "Athlete",
    nickname: sanityDoc.nickname || staticMatch?.nickname || "",
    team: sanityDoc.team || staticMatch?.team || "BFC Academy",
    discipline: sanityDoc.discipline || staticMatch?.discipline || "MMA",
    weight: sanityDoc.weightClass || staticMatch?.weight || "Lightweight",
    record,
    image: imageUrl,
    bio: sanityDoc.bio || staticMatch?.bio || "",
    highlights: sanityDoc.highlights || staticMatch?.highlights || [],
    appearances: sanityDoc.appearances || staticMatch?.appearances || ["BFC 2026"],
  };
}

export function adaptBout(sanityBout: any, index = 0): Bout {
  if (!sanityBout) {
    return staticBouts[index % staticBouts.length];
  }

  const fighterA = adaptAthlete(sanityBout.fighterA, index * 2);
  const fighterB = adaptAthlete(sanityBout.fighterB, index * 2 + 1);

  return {
    segment: (sanityBout.segment || "Featured Bouts") as Bout["segment"],
    left: fighterA.name,
    right: fighterB.name,
    leftTeam: fighterA.team,
    rightTeam: fighterB.team,
    weight: sanityBout.weightClass || fighterA.weight,
    division: sanityBout.division || "Men's Pro",
    discipline: sanityBout.discipline || fighterA.discipline,
    result: sanityBout.resultOutcome || "Pending",
    leftImg: fighterA.image,
    rightImg: fighterB.image,
  };
}

export function adaptEvent(sanityEvent: any) {
  if (!sanityEvent) return staticEvent;

  return {
    name: sanityEvent.name || staticEvent.name,
    title: sanityEvent.title || staticEvent.title,
    date: sanityEvent.date
      ? new Date(sanityEvent.date).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : staticEvent.date,
    dateChip: sanityEvent.dateChip || staticEvent.dateChip,
    venue: sanityEvent.venue || staticEvent.venue,
    doors: sanityEvent.doors || staticEvent.doors,
  };
}

export function adaptResult(sanityResult: any, index = 0) {
  if (!sanityResult) return staticResults[index % staticResults.length];

  return {
    segment: sanityResult.segment || "Main Event",
    winner: sanityResult.winner?.name || "Champion",
    loser: sanityResult.loser?.name || "Contender",
    method: sanityResult.method || "Decision (Unanimous)",
    time: sanityResult.time ? `${sanityResult.round || "R1"} · ${sanityResult.time}` : "R1 · 5:00",
    division: sanityResult.division || "Lightweight · MMA",
  };
}

export function adaptRanking(sanityRanking: any, index = 0) {
  if (!sanityRanking) return staticRankings[index % staticRankings.length];

  const title = sanityRanking.division || staticRankings[index % staticRankings.length].title;
  const list: string[] = [];

  if (sanityRanking.champion?.name) {
    list.push(sanityRanking.champion.name);
  }

  if (Array.isArray(sanityRanking.fighters)) {
    for (const f of sanityRanking.fighters) {
      if (f.athlete?.name) {
        list.push(f.athlete.name);
      }
    }
  }

  return {
    title,
    list: list.length > 0 ? list : staticRankings[index % staticRankings.length].list,
  };
}

export function adaptMediaItem(sanityMedia: any, index = 0) {
  if (!sanityMedia) return staticMediaItems[index % staticMediaItems.length];

  let imageUrl = staticMediaItems[index % staticMediaItems.length].image;
  if (sanityMedia.thumbnail?.asset?.url) {
    imageUrl = sanityMedia.thumbnail.asset.url;
  } else if (sanityMedia.thumbnail?.asset) {
    try {
      imageUrl = urlFor(sanityMedia.thumbnail).width(800).height(1000).url();
    } catch {
      imageUrl = staticMediaItems[index % staticMediaItems.length].image;
    }
  }

  const kind = sanityMedia.type === "video" ? "Video" : "Photos";

  return {
    title: sanityMedia.title || staticMediaItems[index % staticMediaItems.length].title,
    kind,
    image: imageUrl,
  };
}

export function adaptMediaCard(sanityMedia: any, index = 0) {
  let imageUrl = [actionImage, heroImage, newsImage2, trainingImage][index % 4];
  if (sanityMedia?.thumbnail?.asset?.url) {
    imageUrl = sanityMedia.thumbnail.asset.url;
  } else if (sanityMedia?.thumbnail?.asset) {
    try {
      imageUrl = urlFor(sanityMedia.thumbnail).width(800).height(500).url();
    } catch {
      // fallback
    }
  }

  const type: "video" | "image" = sanityMedia?.type === "video" ? "video" : "image";
  const dateFormatted = sanityMedia?.date
    ? new Date(sanityMedia.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Jun 27, 2026";

  return {
    id: sanityMedia?._id || `media-${index + 1}`,
    type,
    category: sanityMedia?.category || (type === "video" ? "Combat" : "Action"),
    title: sanityMedia?.title || "BFC Championship Media",
    date: dateFormatted,
    image: imageUrl,
    videoDuration: sanityMedia?.videoDuration || (type === "video" ? "05:00" : undefined),
    photoCount: sanityMedia?.photoCount ? `${sanityMedia.photoCount} Photos` : (type === "image" ? "20 Photos" : undefined),
  };
}

export function adaptPartner(sanityPartner: any, index = 0) {
  if (!sanityPartner) return staticPartners[index % staticPartners.length];

  return {
    name: sanityPartner.name || "BFC Partner",
    type: sanityPartner.tier || "Sponsor",
    website: sanityPartner.website,
    description: sanityPartner.description,
    logoUrl: sanityPartner.logo?.asset?.url,
  };
}

export function adaptDivisionTable(sanityRanking: any) {
  if (!sanityRanking) return null;

  const divisionName = sanityRanking.division || "DIVISION";
  const id = divisionName.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  const fighters: any[] = [];

  if (sanityRanking.champion?.name) {
    fighters.push({
      pos: 1,
      name: sanityRanking.champion.name,
      slug: sanityRanking.champion.slug?.current || sanityRanking.champion.slug,
      isChampion: true,
      played: 7,
      win: 6,
      loss: 1,
      draw: 0,
      pts: "85.7",
      winTko: 4,
      winSub: 1,
      winDec: 1,
    });
  }

  if (Array.isArray(sanityRanking.fighters)) {
    sanityRanking.fighters.forEach((f: any, idx: number) => {
      if (f.athlete?.name) {
        fighters.push({
          pos: typeof f.pos === "number" ? f.pos : idx + 2,
          name: f.athlete.name,
          slug: f.athlete.slug?.current || f.athlete.slug,
          played: typeof f.played === "number" ? f.played : 5,
          win: typeof f.win === "number" ? f.win : 4,
          loss: typeof f.loss === "number" ? f.loss : 1,
          draw: typeof f.draw === "number" ? f.draw : 0,
          pts: f.pts ? String(f.pts) : "80.0",
          winTko: typeof f.winTko === "number" ? f.winTko : 2,
          winSub: typeof f.winSub === "number" ? f.winSub : 1,
          winDec: typeof f.winDec === "number" ? f.winDec : 1,
        });
      }
    });
  }

  return {
    id,
    division: divisionName.toUpperCase(),
    weightClass: sanityRanking.weightClass || "OFFICIAL DIVISION",
    fighters,
  };
}
