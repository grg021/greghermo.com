import moments from './journey.json'
import { PostSummary, getPostSummaries } from './posts'

/*
 * The timeline on /nextset. Every post in the NextSet topic joins it on its own date, so a new post
 * needs nothing extra. lib/journey.json adds the moments that happened between posts; a moment's
 * optional `post` links it to the post that tells its story.
 */
export interface JourneyStop {
  id: string
  /** YYYY-MM-DD */
  date: string
  title: string
  kind: 'post' | 'moment'
  text?: string
  image?: string
  imagePosition?: string
  minutes?: number
  link?: { href: string; label: string }
  /** Distance along the track, and how high the ball flies on its way to the next stop (0 to 1) */
  x: number
  height: number
}

export interface Journey {
  stops: JourneyStop[]
  /** Where the unfinished last flight ends */
  end: number
  /** Every post the page links to, newest first */
  posts: PostSummary[]
}

const TOPIC = 'nextset'
const DAY = 86_400_000
const LAST_FLIGHT = 360

const daysBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / DAY)

// The longer the wait, the longer and higher the ball flies
const flightLength = (days: number) => Math.round(Math.min(320 + days * 9, 520))
const flightHeight = (days: number) => Math.min(0.32 + 0.15 * Math.sqrt(days), 0.97)

/** `latest` keeps only that many of the newest stops, for the small drawing on the homepage. */
export function getJourney(latest?: number): Journey {
  const all = getPostSummaries()
  const topicPosts = getPostSummaries(TOPIC)
  const bySlug = new Map(all.map((p) => [p.slug, p]))

  const fromMoments = moments.map((m) => {
    if (m.post && !bySlug.has(m.post)) throw new Error(`lib/journey.json: no published post "${m.post}"`)
    return {
      id: `${m.date}-moment`,
      date: m.date,
      title: m.title,
      kind: 'moment' as const,
      text: m.text,
      ...(m.post && { link: { href: `/posts/${m.post}`, label: 'Read the story' } }),
    }
  })
  const fromPosts = [...topicPosts].reverse().map((p) => ({
    id: p.slug,
    date: p.date.slice(0, 10),
    title: p.title,
    kind: 'post' as const,
    minutes: p.minutes,
    ...(p.coverImage && { image: p.coverImage }),
    ...(p.coverPosition && { imagePosition: p.coverPosition }),
    link: { href: `/posts/${p.slug}`, label: 'Read the post' },
  }))

  const ordered = [...fromMoments, ...fromPosts].sort((a, b) => a.date.localeCompare(b.date)).slice(latest ? -latest : 0)
  let x = 0
  const stops = ordered.map((stop, i) => {
    const days = i < ordered.length - 1 ? daysBetween(stop.date, ordered[i + 1].date) : 0
    const placed = { ...stop, x, height: flightHeight(days) }
    x += i < ordered.length - 1 ? flightLength(days) : LAST_FLIGHT
    return placed
  })

  const linked = new Set([...topicPosts.map((p) => p.slug), ...moments.flatMap((m) => m.post ?? [])])
  return { stops, end: x, posts: all.filter((p) => linked.has(p.slug)) }
}
