import { CSSProperties, KeyboardEvent, useCallback, useEffect, useRef, useState } from 'react'
import { format, parseISO } from 'date-fns'
import { Journey } from '../../lib/journey'
import { VIEW, altitude, flightsOf, pathOf } from '../nextset/flight'
import styles from './NextSet.module.css'

/*
 * NextSet: the latest stops of the journey on /nextset, drawn small, on one court-blue panel. The ball flies it
 * once when it comes on screen, then waits to be dragged back. A native range input lies over the
 * drawing, so touch, mouse, keyboard and screen readers all move the same ball.
 */
type Props = Pick<Journey, 'stops' | 'end'>

const RALLY_MS = 4800

export default function NextSet({ stops, end }: Props) {
  const flights = flightsOf(stops, end)
  const targets = [...stops.map((s) => s.x), end]
  const last = targets.length - 1
  const [x, setX] = useState(end)
  const [shown, setShown] = useState(last)
  const court = useRef<HTMLDivElement>(null)
  const frame = useRef(0)

  const nearest = (to: number) =>
    targets.reduce((best, t, i) => (Math.abs(t - to) < Math.abs(targets[best] - to) ? i : best), 0)

  const fly = useCallback((from: number, to: number, ms: number) => {
    cancelAnimationFrame(frame.current)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setX(to)
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / ms, 0), 1)
      setX(from + (to - from) * (1 - (1 - t) ** 1.6))
      if (t < 1) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const box = court.current
    // Already past it (a restored scroll or a link further down): leave the ball where it is
    if (box.getBoundingClientRect().top < 0) return
    frame.current = requestAnimationFrame(() => setX(0))
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        seen.disconnect()
        fly(0, end, RALLY_MS)
      },
      { threshold: 0.7 }
    )
    seen.observe(box)
    // Taking hold of the ball first cancels the opening flight
    const cancel = () => seen.disconnect()
    box.addEventListener('input', cancel)
    box.addEventListener('keydown', cancel)
    return () => {
      seen.disconnect()
      cancelAnimationFrame(frame.current)
      box.removeEventListener('input', cancel)
      box.removeEventListener('keydown', cancel)
    }
  }, [end, fly])

  const drag = (to: number) => {
    cancelAnimationFrame(frame.current)
    setX(to)
    setShown(nearest(to))
  }

  const settle = (to: number) => fly(to, targets[nearest(to)], 260)

  const onKeyDown = (e: KeyboardEvent) => {
    const to = {
      ArrowRight: shown + 1,
      ArrowUp: shown + 1,
      ArrowLeft: shown - 1,
      ArrowDown: shown - 1,
      Home: 0,
      End: last,
    }[e.key]
    if (to === undefined || e.metaKey || e.ctrlKey || e.altKey) return
    e.preventDefault()
    const index = Math.min(Math.max(to, 0), last)
    setShown(index)
    fly(x, targets[index], 420)
  }

  const up = altitude(flights, x)
  const day = (date: string) => format(parseISO(date), 'MMMM d')
  const current = stops[shown]

  return (
    <section className="section" id="nextset" aria-labelledby="nextset-h">
      <div className="wrap">
        <div className={`ground-inverse ${styles.panel}`}>
          <div className={styles.head}>
            <div>
              <h2 id="nextset-h">I’m building NextSet, a workout app your AI can coach.</h2>
              <p>
                It started when my back gave out after a tennis final. Each bounce is a step since then, mistakes
                included.
              </p>
            </div>
            <a className="btn btn--primary" href="/nextset">
              Follow the journey
            </a>
          </div>

          <div
            className={styles.court}
            ref={court}
            style={{ '--at': x / end, '--up': up, '--sink': Math.min(up * 12, 1) } as CSSProperties}
          >
            <svg className={styles.flights} viewBox={`0 0 ${end} ${VIEW}`} preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <clipPath id="nextset-travelled">
                  <rect x="0" y="-100" width={x} height={VIEW + 200} />
                </clipPath>
              </defs>
              {flights.map((f) => (
                <path key={f.x} d={pathOf(f)} />
              ))}
              <g clipPath="url(#nextset-travelled)" className={styles.travelled}>
                {flights.map((f) => (
                  <path key={f.x} d={pathOf(f)} />
                ))}
              </g>
            </svg>
            {stops.map((s) => (
              <span key={s.id} className={styles.mark} data-kind={s.kind} style={{ left: `${(s.x / end) * 100}%` }} />
            ))}
            <svg className={styles.ball} viewBox="0 0 40 40" aria-hidden="true">
              <g transform={`rotate(${x * 0.5} 20 20)`}>
                <circle cx="20" cy="20" r="20" />
                <path d="M7 5.5C14 13 14 27 7 34.5M33 5.5C26 13 26 27 33 34.5" />
              </g>
            </svg>
            <input
              type="range"
              className={styles.range}
              min={0}
              max={end}
              value={Math.round(x)}
              aria-label="NextSet timeline"
              aria-valuetext={current ? `${day(current.date)}: ${current.title}` : 'Today: still in the air'}
              onChange={(e) => drag(Number(e.target.value))}
              onPointerUp={(e) => settle(Number(e.currentTarget.value))}
              onPointerCancel={(e) => settle(Number(e.currentTarget.value))}
              onKeyDown={onKeyDown}
            />
          </div>

          <div className={styles.ground}>
            {/* Every caption takes the same grid cell, so the panel keeps its height while the ball moves */}
            <div className={styles.captions}>
              {stops.map((s, i) => (
                <div key={s.id} data-shown={i === shown || undefined}>
                  <h3>{s.title}</h3>
                  <p>
                    <time dateTime={s.date}>{day(s.date)}</time>
                    {s.text && `. ${s.text}`}
                  </p>
                  {s.link && (
                    <a className={styles.story} href={s.link.href} aria-label={`${s.link.label}: ${s.title}`}>
                      {s.link.label}
                    </a>
                  )}
                </div>
              ))}
              <div data-shown={shown === last || undefined}>
                <h3>Still in the air</h3>
                <p>I work on it almost daily, so there’s more coming. Drag the ball to look back.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
