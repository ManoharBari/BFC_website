import { defineQuery } from 'next-sanity'

// 1. NEWS POSTS QUERIES
export const POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    _id,
    title,
    slug,
    category,
    publishedAt,
    excerpt,
    readTime,
    featured,
    tags,
    mainImage {
      asset->{
        _id,
        url,
        metadata {
          lqip,
          dimensions { width, height }
        }
      },
      alt
    }
  }
`)

export const POST_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    category,
    publishedAt,
    excerpt,
    readTime,
    featured,
    tags,
    author,
    mainImage {
      asset->{
        _id,
        url,
        metadata {
          lqip,
          dimensions { width, height }
        }
      },
      alt
    },
    body
  }
`)

// 2. ATHLETES & ROSTER QUERIES
export const ATHLETES_QUERY = defineQuery(`
  *[_type == "athlete" && defined(slug.current)] | order(name asc) {
    _id,
    name,
    slug,
    nickname,
    team,
    discipline,
    weightClass,
    status,
    division,
    record,
    taleOfTheTape,
    image {
      asset->{
        _id,
        url,
        metadata {
          lqip,
          dimensions { width, height }
        }
      },
      alt
    },
    actionImage {
      asset->{
        _id,
        url
      },
      alt
    },
    bio,
    highlights,
    appearances,
    socials
  }
`)

export const ATHLETE_QUERY = defineQuery(`
  *[_type == "athlete" && slug.current == $slug][0] {
    _id,
    name,
    slug,
    nickname,
    team,
    discipline,
    weightClass,
    status,
    division,
    record,
    taleOfTheTape,
    image {
      asset->{
        _id,
        url,
        metadata {
          lqip,
          dimensions { width, height }
        }
      },
      alt
    },
    actionImage {
      asset->{
        _id,
        url
      },
      alt
    },
    bio,
    highlights,
    appearances,
    socials
  }
`)

// 3. EVENT QUERIES
export const EVENT_QUERY = defineQuery(`
  *[_type == "event"][0] {
    _id,
    name,
    slug,
    title,
    date,
    dateChip,
    venue,
    doors,
    status,
    ticketUrl,
    ticketInfo,
    description,
    heroImage {
      asset->{
        _id,
        url,
        metadata {
          lqip,
          dimensions { width, height }
        }
      },
      alt
    },
    featuredFighters[]-> {
      _id,
      name,
      slug,
      nickname,
      image {
        asset->{ _id, url }
      }
    }
  }
`)

export const EVENTS_QUERY = defineQuery(`
  *[_type == "event"] | order(date desc) {
    _id,
    name,
    slug,
    title,
    date,
    dateChip,
    venue,
    doors,
    status,
    ticketUrl,
    ticketInfo,
    description,
    heroImage {
      asset->{
        _id,
        url
      },
      alt
    }
  }
`)

// 4. FIGHT CARDS (BOUTS) QUERIES
export const BOUTS_QUERY = defineQuery(`
  *[_type == "bout"] | order(order asc) {
    _id,
    segment,
    order,
    weightClass,
    division,
    discipline,
    titleFight,
    championshipTitle,
    rounds,
    status,
    resultOutcome,
    winner-> {
      _id,
      name,
      slug
    },
    fighterA-> {
      _id,
      name,
      slug,
      nickname,
      team,
      discipline,
      record,
      taleOfTheTape,
      image {
        asset->{ _id, url }
      }
    },
    fighterB-> {
      _id,
      name,
      slug,
      nickname,
      team,
      discipline,
      record,
      taleOfTheTape,
      image {
        asset->{ _id, url }
      }
    }
  }
`)

// 5. OFFICIAL RESULTS QUERIES
export const RESULTS_QUERY = defineQuery(`
  *[_type == "fightResult"] | order(_createdAt desc) {
    _id,
    segment,
    division,
    method,
    round,
    time,
    scorecards,
    recap,
    highlightVideoUrl,
    event-> {
      _id,
      name,
      date
    },
    winner-> {
      _id,
      name,
      slug,
      nickname,
      image {
        asset->{ _id, url }
      }
    },
    loser-> {
      _id,
      name,
      slug,
      nickname,
      image {
        asset->{ _id, url }
      }
    }
  }
`)

// 6. RANKING TABLES & LEADERBOARDS QUERIES
export const RANKINGS_QUERY = defineQuery(`
  *[_type == "rankingTable"] | order(order asc) {
    _id,
    division,
    weightClass,
    order,
    lastUpdated,
    champion-> {
      _id,
      name,
      slug,
      nickname,
      image {
        asset->{ _id, url }
      }
    },
    fighters[] {
      pos,
      played,
      win,
      loss,
      draw,
      pts,
      winTko,
      winSub,
      winDec,
      movement,
      athlete-> {
        _id,
        name,
        slug,
        nickname,
        team
      }
    }
  }
`)

// 7. MEDIA & VIDEO HIGHLIGHTS QUERIES
export const MEDIA_QUERY = defineQuery(`
  *[_type == "mediaItem"] | order(date desc) {
    _id,
    title,
    slug,
    type,
    category,
    date,
    videoUrl,
    videoDuration,
    photoCount,
    description,
    featured,
    thumbnail {
      asset->{
        _id,
        url,
        metadata {
          lqip,
          dimensions { width, height }
        }
      },
      alt
    },
    gallery[] {
      asset->{ _id, url },
      alt,
      caption
    }
  }
`)

// 8. PARTNERS & SPONSORS QUERIES
export const PARTNERS_QUERY = defineQuery(`
  *[_type == "partner"] | order(tier asc, name asc) {
    _id,
    name,
    tier,
    website,
    description,
    logo {
      asset->{ _id, url },
      alt
    }
  }
`)
