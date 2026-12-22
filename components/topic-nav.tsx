import { useEffect, useRef } from 'react'
import { TOPICS, topicPath } from '../lib/topics'

/* The same row on /posts and on every topic page, so readers can move between topics in one tap. */
export default function TopicNav({ current }: { current?: string }) {
  const list = useRef<HTMLUListElement>(null)

  // On a phone the row scrolls sideways: bring the current topic into it
  useEffect(() => {
    const active = list.current?.querySelector<HTMLElement>('[aria-current]')
    if (active) list.current.scrollLeft = active.offsetLeft - list.current.offsetLeft - 24
  }, [])

  const items = [
    { href: '/posts', name: 'All posts', active: !current },
    ...TOPICS.map((t) => ({ href: topicPath(t.slug), name: t.name, active: t.slug === current })),
  ]
  return (
    <nav aria-label="Topics" className="wrap pb-8 md:pb-10">
      <ul ref={list} className="topic-tabs">
        {items.map(({ href, name, active }) => (
          <li key={href} className="shrink-0">
            <a href={href} aria-current={active ? 'page' : undefined} className="topic-tab">
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
