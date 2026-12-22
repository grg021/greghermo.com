import { format, parseISO } from 'date-fns'
import { PostSummary } from '../lib/posts'
import { topicPath } from '../lib/topics'

interface Props {
  posts: PostSummary[]
  /** The topic page being shown; its own name isn't repeated on every row */
  currentTopic?: string
}

/* Posts under the year they came out, newest first. */
export default function PostList({ posts, currentTopic }: Props) {
  const years: { year: string; posts: PostSummary[] }[] = []
  for (const post of posts) {
    const year = format(parseISO(post.date), 'yyyy')
    const last = years[years.length - 1]
    if (last?.year === year) last.posts.push(post)
    else years.push({ year, posts: [post] })
  }

  return (
    <>
      {years.map(({ year, posts: yearPosts }) => (
        <section
          key={year}
          aria-labelledby={`year-${year}`}
          className="[display:grid] gap-x-10 border-t border-rule pt-8 first:border-t-0 md:grid-cols-[8rem_minmax(0,1fr)] md:pt-10"
        >
          <h2 id={`year-${year}`} className="tabular text-xl font-medium text-ink md:pt-0.5">
            {year}
          </h2>
          <ol className="pb-4 md:pb-6">
            {yearPosts.map((post) => {
              const topics = post.topics.filter((t) => t.slug !== currentTopic)
              return (
                <li key={post.slug} className="py-5 first:pt-4 md:py-6 md:first:pt-0">
                  <h3 className="max-w-[40ch] text-balance font-display text-xl font-medium leading-snug md:text-2xl">
                    <a
                      href={`/posts/${post.slug}`}
                      className="decoration-accent decoration-2 underline-offset-[5px] hover:underline"
                    >
                      {post.title}
                    </a>
                  </h3>
                  <p className="mt-2 max-w-measure leading-relaxed text-muted">{post.excerpt}</p>
                  <p className="meta mt-1 flex flex-wrap items-center gap-x-5 text-muted">
                    <time dateTime={post.date} className="tabular">
                      {format(parseISO(post.date), 'MMM d')}
                    </time>
                    <span>{post.minutes} min read</span>
                    {topics.map((topic) => (
                      <a key={topic.slug} href={topicPath(topic.slug)} className="topic-link">
                        {topic.name}
                      </a>
                    ))}
                  </p>
                </li>
              )
            })}
          </ol>
        </section>
      ))}
    </>
  )
}
