import { format, parseISO } from 'date-fns'
import { PostConnections as Connections, PostSummary } from '../lib/posts'
import { topicPath } from '../lib/topics'

function Step({ label, post, rel }: { label: string; post: PostSummary; rel: 'prev' | 'next' }) {
  return (
    <a href={`/posts/${post.slug}`} rel={rel} className="group block border-t border-rule py-6">
      <span className="text-[0.9375rem] text-muted">{label}</span>
      <span className="mt-1 block max-w-[36ch] text-balance font-display text-xl font-medium leading-snug text-ink decoration-accent decoration-2 underline-offset-[5px] group-hover:underline md:text-2xl">
        {post.title}
      </span>
    </a>
  )
}

/* Where to go after a post: along its topic, across to related ones, or back to the list. */
export default function PostConnections({ topic, earlier, later, related }: Connections) {
  return (
    <div className="wrap pt-14 md:pt-20">
      {topic && (earlier || later) && (
        <nav aria-labelledby="topic-h" className="pb-10 md:pb-14">
          <h2 id="topic-h" className="display mb-6 text-[1.75rem] md:text-[2rem]">
            More in{' '}
            <a href={topicPath(topic.slug)} className="text-accent underline decoration-2 underline-offset-[6px]">
              {topic.name}
            </a>
          </h2>
          <div className="[display:grid] gap-x-6 md:grid-cols-2">
            {later && <Step label="Next post" post={later} rel="next" />}
            {earlier && <Step label="Previous post" post={earlier} rel="prev" />}
          </div>
        </nav>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-h">
          <h2 id="related-h" className="display mb-6 text-[1.75rem] md:text-[2rem]">
            Related posts
          </h2>
          <ul className="[display:grid] gap-x-6 md:grid-cols-3">
            {related.map((post) => (
              <li key={post.slug} className="border-t border-rule py-6">
                <h3 className="text-balance font-display text-lg font-medium leading-snug">
                  <a href={`/posts/${post.slug}`} className="decoration-accent decoration-2 underline-offset-[5px] hover:underline">
                    {post.title}
                  </a>
                </h3>
                <p className="mt-2 line-clamp-3 leading-relaxed text-muted">{post.excerpt}</p>
                <p className="meta mt-3 flex gap-x-5 text-muted">
                  <time dateTime={post.date}>{format(parseISO(post.date), 'MMM yyyy')}</time>
                  <span>{post.minutes} min read</span>
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="pt-6">
        <a className="link" href="/posts">
          See all posts
        </a>
      </p>
    </div>
  )
}
