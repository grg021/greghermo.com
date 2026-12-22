import { useEffect, useState } from 'react'
import { Heading } from '../lib/markdown'

/** The section being read: the last heading that has passed the upper part of the screen. */
function useCurrentHeading(headings: Heading[]) {
  const [current, setCurrent] = useState<string | null>(null)

  useEffect(() => {
    const els = headings.map(({ id }) => document.getElementById(id)).filter((el) => el !== null)
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.3
      const passed = els.filter((el) => el.getBoundingClientRect().top <= line)
      setCurrent(passed.length ? passed[passed.length - 1].id : null)
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [headings])

  return current
}

/* Beside the text on a wide screen: stays in view and marks the section being read. */
export function ContentsRail({ headings }: { headings: Heading[] }) {
  const current = useCurrentHeading(headings)
  return (
    <nav aria-label="In this post" className="sticky top-[calc(var(--nav,72px)+32px)] hidden max-h-[calc(100vh-var(--nav,72px)-64px)] overflow-y-auto pr-8 xl:block">
      <p className="text-sm font-medium text-ink">In this post</p>
      <ol className="mt-3">
        {headings.map(({ id, text }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={current === id ? 'location' : undefined}
              className="block py-1.5 text-sm leading-snug text-muted decoration-2 underline-offset-4 hover:text-ink hover:underline aria-[current]:font-medium aria-[current]:text-accent"
            >
              {text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/* Above the text on phones and tablets: closed until the reader wants it. */
export function ContentsDisclosure({ headings }: { headings: Heading[] }) {
  return (
    <details className="contents-box mx-auto mb-8 max-w-measure rounded-[8px] border border-rule xl:hidden">
      <summary className="flex min-h-12 cursor-pointer items-center justify-between px-4 font-medium text-ink">
        In this post
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2 4.5 6 8.5l4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <ol className="px-4 pb-3">
        {headings.map(({ id, text }) => (
          <li key={id}>
            <a href={`#${id}`} className="flex min-h-11 items-center leading-snug text-accent decoration-2 underline-offset-4 hover:underline">
              {text}
            </a>
          </li>
        ))}
      </ol>
    </details>
  )
}
