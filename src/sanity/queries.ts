import { defineQuery } from 'next-sanity'

export const POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    _id,
    title,
    slug,
    category,
    publishedAt,
    excerpt,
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

export const ATHLETES_QUERY = defineQuery(`
  *[_type == "athlete" && defined(slug.current)] | order(name asc) {
    _id,
    name,
    slug,
    nickname,
    team,
    discipline,
    weightClass,
    record,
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
    bio,
    highlights,
    appearances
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
    record,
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
    bio,
    highlights,
    appearances
  }
`)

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
    }
  }
`)

export const BOUTS_QUERY = defineQuery(`
  *[_type == "bout"] | order(order asc) {
    _id,
    segment,
    weightClass,
    division,
    discipline,
    result,
    order,
    fighterA-> {
      _id,
      name,
      nickname,
      team,
      discipline,
      image {
        asset->{ _id, url }
      }
    },
    fighterB-> {
      _id,
      name,
      nickname,
      team,
      discipline,
      image {
        asset->{ _id, url }
      }
    }
  }
`)
