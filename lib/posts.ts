import { getAllPosts } from './api'
import { readingMinutes } from './markdown'
import { TopicLink, topicsFor } from './topics'
import { LooseObject } from './types'

/** What a list of posts shows for each one. */
export interface PostSummary {
  slug: string
  title: string
  date: string
  excerpt: string
  minutes: number
  topics: TopicLink[]
  coverImage?: string
  coverPosition?: string
}

interface IndexedPost extends PostSummary {
  tags: string[]
  /** Slugs of the posts this one links to in its text */
  links: string[]
}

export interface PostConnections {
  topic: TopicLink | null
  earlier: PostSummary | null
  later: PostSummary | null
  related: PostSummary[]
}

const RELATED_COUNT = 3

const linkedSlugs = (content: string) =>
  Array.from(content.matchAll(/\]\((?:https?:\/\/(?:www\.)?greghermo\.com)?\/posts\/([\w-]+)/g), (m) => m[1])

function toIndexed(post: LooseObject): IndexedPost {
  const tags = (post.tags ?? []) as string[]
  const content = (post.content ?? '') as string
  return {
    slug: post.slug as string,
    title: post.title as string,
    date: post.date as string,
    excerpt: (post.excerpt ?? '') as string,
    minutes: readingMinutes(content),
    topics: topicsFor(tags).map(({ slug, name }) => ({ slug, name })),
    tags,
    links: linkedSlugs(content),
    coverImage: post.coverImage as string | undefined,
    coverPosition: post.coverPosition as string | undefined,
  }
}

const toSummary = (post: IndexedPost): PostSummary => {
  const { slug, title, date, excerpt, minutes, topics, coverImage, coverPosition } = post
  // Covers are left out when missing: Next can't serialize undefined props
  return {
    slug, title, date, excerpt, minutes, topics,
    ...(coverImage && { coverImage }),
    ...(coverPosition && { coverPosition }),
  }
}

const FIELDS = ['title', 'date', 'slug', 'excerpt', 'tags', 'content', 'coverImage', 'coverPosition']

const indexPosts = (includeDrafts = false) => getAllPosts(FIELDS, 0, { includeDrafts }).map(toIndexed)

/** Published posts, newest first, optionally only those in one topic. */
export function getPostSummaries(topicSlug?: string): PostSummary[] {
  return indexPosts()
    .filter((post) => !topicSlug || post.topics.some((t) => t.slug === topicSlug))
    .map(toSummary)
}

/**
 * Everything a post links on to, worked out from its tags and the links in its text:
 * the posts before and after it in its main topic, then the closest others.
 */
export function getConnections(slug: string): PostConnections {
  const all = indexPosts(true)
  const post = all.find((p) => p.slug === slug)
  const published = new Set(getAllPosts(['slug']).map((p) => p.slug as string))
  // Keeps the post itself, so a draft still finds its place in the order
  const visible = all.filter((p) => p.slug === slug || published.has(p.slug))

  const topic = post.topics[0] ?? null
  const inTopic = topic ? visible.filter((p) => p.topics.some((t) => t.slug === topic.slug)) : []
  const at = inTopic.findIndex((p) => p.slug === slug)
  const later = inTopic[at - 1] ?? null
  const earlier = inTopic[at + 1] ?? null

  const tagCount = (tag: string) => visible.filter((p) => p.tags.includes(tag)).length
  const closeness = (other: IndexedPost) => {
    const linked = post.links.includes(other.slug) || other.links.includes(slug) ? 3 : 0
    // A tag few posts share says more than a common one
    return post.tags
      .filter((tag) => other.tags.includes(tag))
      .reduce((sum, tag) => sum + 2 / tagCount(tag), linked)
  }

  const others = visible.filter((p) => p.slug !== slug && p !== earlier && p !== later)
  const close = others
    .map((p) => ({ p, score: closeness(p) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score) // stable, so ties stay newest first
    .map((r) => r.p)
  // Only when nothing is linked or shares a tag: whatever else is in the same topics
  const sameTopic = others.filter((p) => p.topics.some((t) => post.topics.some((own) => own.slug === t.slug)))
  const related = (close.length ? close : sameTopic).slice(0, RELATED_COUNT).map(toSummary)

  return {
    topic,
    earlier: earlier && toSummary(earlier),
    later: later && toSummary(later),
    related,
  }
}
