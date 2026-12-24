import Image from 'next/image'
import { format, parseISO } from 'date-fns'
import { TOPICS, topicPath } from '../../lib/topics'
import { Post } from '../../lib/types'

/* Writing: the latest posts as open cards, each with its own cover photograph. */

type Props = { posts: Post[] }

export default function Writing({ posts }: Props) {
  return (
    <section className="section" id="writing" aria-labelledby="writing-h">
      <div className="wrap">
        <div className="section-head section-head--row">
          <div>
            <h2 id="writing-h">
              Posts on levelling up as a developer.
            </h2>
          </div>
          <a className="link" href="/posts">
            See all posts
          </a>
        </div>
        <div className="grid">
          {posts.slice(0, 2).map((post) => (
            <a className="card card--open span-6" href={`/posts/${post.slug}`} key={post.slug}>
              {post.coverImage && (
                <div className="panel panel--top">
                  <Image
                    className="frame__img"
                    src={post.coverImage}
                    width={1200}
                    height={675}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    style={{ objectPosition: post.coverPosition }}
                    alt=""
                    data-source="client"
                    data-subject="post cover"
                  />
                </div>
              )}
              <p className="t-small muted">
                <time dateTime={post.date}>{format(parseISO(post.date), 'MMMM yyyy')}</time>
              </p>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </a>
          ))}
        </div>
        <ul className="writing__topics" aria-label="Topics">
          {TOPICS.map((topic) => (
            <li key={topic.slug}>
              <a className="topic-link" href={topicPath(topic.slug)}>
                {topic.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
