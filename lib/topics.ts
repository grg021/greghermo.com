import data from './topics.json'

/*
 * The topics readers browse by. A post joins a topic through its front matter `tags`, so a new post
 * needs no other field. The list lives in JSON because scripts/generate-feeds.mjs reads it too.
 */
export interface Topic {
  slug: string
  name: string
  description: string
  /** A page of its own in place of /posts/topics/<slug> */
  path?: string
  tags: string[]
}

export type TopicLink = Pick<Topic, 'slug' | 'name'>

export const TOPICS: Topic[] = data

export const topicPath = (slug: string) => TOPICS.find((t) => t.slug === slug)?.path ?? `/posts/topics/${slug}`

/** The topics a post belongs to, in TOPICS order. The first one is its main topic. */
export function topicsFor(tags: string[] = []): Topic[] {
  return TOPICS.filter((topic) => topic.tags.some((tag) => tags.includes(tag)))
}
