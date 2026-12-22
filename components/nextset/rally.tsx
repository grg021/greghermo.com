import { CSSProperties, FocusEvent, KeyboardEvent, MouseEvent, PointerEvent, useCallback, useEffect, useRef, useState } from 'react'
import { format, parseISO } from 'date-fns'
import { Journey, JourneyStop } from '../../lib/journey'
import styles from './rally.module.css'

/*
 * The rally: the NextSet timeline as the flight of a tennis ball. The strip is a plain list in a
 * sideways scroller, and the ball's place in the air is worked out from how far it has scrolled, so
 * swiping, dragging, the keyboard and the buttons all move the same ball. It is a div, not a section:
 * the kit fixes the height of every section in main.
 */
type Props = Pick<Journey, 'stops' | 'end'>
type Flight = { x: number; length: number; height: number; open?: boolean }

const VIEW = 1000 // height of the flight drawing's own units; the CSS sets the real height
const OPEN_HEIGHT = 0.62
const PAUSE_ON_STOP = 1500
const SETTLE_AFTER = 160

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))

function flightsOf(stops: JourneyStop[], end: number): Flight[] {
  return stops.map((s, i) => {
    const next = stops[i + 1]
    return next
      ? { x: s.x, length: next.x - s.x, height: s.height }
      : { x: s.x, length: end - s.x, height: OPEN_HEIGHT, open: true }
  })
}

/** 0 on the ground, 1 at the top of the tallest flight */
function altitude(flights: Flight[], x: number) {
  const f = flights.findLast((flight) => flight.x <= x) ?? flights[0]
  const t = Math.min(Math.max((x - f.x) / f.length, 0), 1)
  return f.open ? f.height * (1 - (1 - t) ** 2) : 4 * f.height * t * (1 - t)
}

// A quadratic curve's control point sits at twice the height the curve reaches
const pathOf = (f: Flight) => {
  const y = (h: number) => VIEW - h * VIEW
  return f.open
    ? `M${f.x} ${VIEW} Q${f.x + f.length / 2} ${y(f.height)} ${f.x + f.length} ${y(f.height)}`
    : `M${f.x} ${VIEW} Q${f.x + f.length / 2} ${y(2 * f.height)} ${f.x + f.length} ${VIEW}`
}

const day = (date: string) => format(parseISO(date), 'MMM d')
const month = (date: string) => date.slice(0, 7)

export default function Rally({ stops, end }: Props) {
  const flights = flightsOf(stops, end)
  const targets = [...stops.map((s) => s.x), end]
  const last = targets.length - 1

  const [active, setActive] = useState(0)
  const [ended, setEnded] = useState(false)
  const [playing, setPlaying] = useState(false)
  const activeRef = useRef(0)
  const scroller = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const intro = useRef<HTMLDivElement>(null)
  const sky = useRef<HTMLDivElement>(null)
  const ball = useRef<HTMLButtonElement>(null)
  const travelled = useRef<SVGRectElement>(null)
  const motion = useRef({ run: 0, moving: false, held: false, settle: 0, goal: 0, reduced: false })
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null)

  /** Real pixels for one unit of the track; smaller on a phone */
  const unit = () => track.current.offsetWidth / end

  const draw = useCallback(
    (x: number, hop = 0) => {
      const up = altitude(flights, x)
      const lift = up * sky.current.offsetHeight + hop
      // On the ground the ball touches the line; in the air its centre follows the flight
      const sink = Math.min((up * sky.current.offsetHeight) / 60, 1) * (ball.current.offsetHeight / 2)
      const squash = motion.current.moving && lift < 14 ? 1 - (14 - lift) / 50 : 1
      ball.current.style.transform = `translate3d(0, ${sink - lift}px, 0) scale(${2 - squash}, ${squash})`
      ball.current.style.setProperty('--spin', `${x * 1.1}deg`)
      intro.current.style.setProperty('--scrolled', `${scroller.current.scrollLeft}px`)
      travelled.current.setAttribute('width', String(Math.max(x, 0)))
      setEnded(x > end - 2)
      const nearest = targets.reduce((best, t, i) => (Math.abs(t - x) < Math.abs(targets[best] - x) ? i : best), 0)
      if (nearest !== activeRef.current) {
        activeRef.current = nearest
        setActive(nearest)
      }
    },
    // The track never changes after the first render
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  /** Runs `frame` with 0 to 1 over `ms`; false when something else took over. */
  const animate = useCallback((run: number, ms: number, frame: (t: number) => void) => {
    return new Promise<boolean>((done) => {
      const start = performance.now()
      const tick = (now: number) => {
        if (motion.current.run !== run) return done(false)
        const t = Math.min(Math.max((now - start) / ms, 0), 1)
        frame(t)
        if (t < 1) requestAnimationFrame(tick)
        else done(true)
      }
      requestAnimationFrame(tick)
    })
  }, [])

  const stop = useCallback(() => {
    motion.current.run++
    motion.current.moving = false
    clearTimeout(motion.current.settle)
    setPlaying(false)
  }, [])

  /** Two small bounces, once the ball has come down on a stop */
  const dribble = useCallback(
    (run: number, x: number, height: number) =>
      animate(run, 520, (t) => {
        const [from, length, h] = t < 0.62 ? [0, 0.62, height] : [0.62, 0.38, height * 0.3]
        const p = (t - from) / length
        draw(x, 4 * h * p * (1 - p))
      }),
    [animate, draw]
  )

  const flyTo = useCallback(
    async (index: number, run: number) => {
      const m = motion.current
      m.goal = index
      const to = targets[index]
      const from = scroller.current.scrollLeft / unit()
      const place = (x: number) => {
        scroller.current.scrollLeft = x * unit()
        draw(x)
      }
      if (m.reduced || Math.abs(to - from) < 1) {
        place(to)
        return m.run === run
      }
      m.moving = true
      const hops = Math.max(Math.abs(targets.findIndex((t) => t >= from - 1) - index), 1)
      const ms = Math.min(hops === 1 ? 420 + Math.abs(to - from) * 1.15 : 700 + hops * 130, 1900)
      const arrived = await animate(run, ms, (t) => {
        // One flight keeps a steady pace, as a ball does; a longer trip eases out
        place(lerp(from, to, hops === 1 ? t : 1 - (1 - t) ** 3))
      })
      if (!arrived) return false
      const landed = index === last || (await dribble(run, to, 34))
      if (landed) {
        m.moving = false
        draw(to) // back to its round shape
      }
      return landed
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [animate, draw, dribble]
  )

  const goTo = useCallback(
    (index: number) => {
      stop()
      void flyTo(Math.min(Math.max(index, 0), last), motion.current.run)
    },
    [flyTo, last, stop]
  )

  // Counted from where the ball is heading, so quick presses add up
  const step = (by: number) => goTo((motion.current.moving ? motion.current.goal : activeRef.current) + by)

  const play = async () => {
    if (playing) return stop()
    stop()
    const run = motion.current.run
    setPlaying(true)
    // The first stop still ahead of the ball, so a rally paused in the air lands where it was going
    const ahead = () => targets.findIndex((t) => t > scroller.current.scrollLeft / unit() + 2)
    if (ahead() === -1) {
      if (!(await flyTo(0, run))) return
      await wait(PAUSE_ON_STOP)
    }
    while (motion.current.run === run && ahead() !== -1) {
      if (!(await flyTo(ahead(), run))) return
      await wait(PAUSE_ON_STOP)
    }
    if (motion.current.run === run) setPlaying(false)
  }

  const settleSoon = useCallback(() => {
    const m = motion.current
    clearTimeout(m.settle)
    if (m.reduced) return
    m.settle = window.setTimeout(() => {
      if (!m.held && !m.moving) void flyTo(activeRef.current, ++m.run)
    }, SETTLE_AFTER)
  }, [flyTo])

  useEffect(() => {
    const m = motion.current
    const box = scroller.current
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const readPreference = () => (m.reduced = query.matches)
    readPreference()
    query.addEventListener('change', readPreference)

    const onScroll = () => {
      if (m.moving) return
      draw(box.scrollLeft / unit())
      settleSoon()
    }
    // A finger or wheel on the strip takes the ball over from whatever was running
    const onTouch = () => {
      stop()
      m.held = true
    }
    const onRelease = () => {
      m.held = false
      settleSoon()
    }
    const onWheel = (e: WheelEvent) => Math.abs(e.deltaX) > Math.abs(e.deltaY) && stop()
    const onResize = () => {
      box.scrollLeft = targets[activeRef.current] * unit()
      draw(targets[activeRef.current])
    }
    box.addEventListener('scroll', onScroll, { passive: true })
    box.addEventListener('touchstart', onTouch, { passive: true })
    box.addEventListener('touchend', onRelease)
    box.addEventListener('touchcancel', onRelease)
    box.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('resize', onResize)

    // The serve: the ball drops in once. A browser that restored the scroll keeps its place.
    const x = box.scrollLeft / unit()
    draw(x)
    if (!m.reduced && x === 0) {
      const run = ++m.run
      const drop = sky.current.offsetHeight * 0.8
      void animate(run, 480, (t) => draw(0, drop * (1 - t * t))).then((ok) => ok && dribble(run, 0, 90))
    }
    return () => {
      m.run++
      clearTimeout(m.settle)
      query.removeEventListener('change', readPreference)
      box.removeEventListener('scroll', onScroll)
      box.removeEventListener('touchstart', onTouch)
      box.removeEventListener('touchend', onRelease)
      box.removeEventListener('touchcancel', onRelease)
      box.removeEventListener('wheel', onWheel)
      window.removeEventListener('resize', onResize)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animate, draw, dribble, settleSoon, stop])

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    const move = { ArrowRight: () => step(1), ArrowLeft: () => step(-1), Home: () => goTo(0), End: () => goTo(last) }[e.key]
    if (!move) return
    e.preventDefault()
    move()
  }

  // Tabbing to a link brings its stop to the ball
  const onFocus = (e: FocusEvent, index: number) => {
    if (e.target.matches(':focus-visible') && index !== activeRef.current) goTo(index)
  }

  // Dragging with a mouse; touch already scrolls by itself
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    stop()
    motion.current.held = true
    drag.current = { x: e.clientX, left: scroller.current.scrollLeft, moved: false }
  }
  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current
    if (!d) return
    const by = e.clientX - d.x
    if (!d.moved && Math.abs(by) < 5) return
    if (!d.moved) {
      d.moved = true
      scroller.current.setPointerCapture(e.pointerId)
    }
    scroller.current.scrollLeft = d.left - by
  }
  const onPointerEnd = () => {
    if (!drag.current) return
    motion.current.held = false
    const { moved } = drag.current
    // Kept until the click that follows has been swallowed
    setTimeout(() => (drag.current = null))
    if (moved) settleSoon()
  }
  const onClickCapture = (e: MouseEvent) => {
    if (!drag.current?.moved) return
    e.preventDefault()
    e.stopPropagation()
  }

  const months = stops.flatMap((s, i) =>
    i === 0 || month(s.date) !== month(stops[i - 1].date) ? [{ index: i, date: s.date }] : []
  )
  const activeMonth = months.findLast((m) => m.index <= active)?.index
  const at = (x: number) => ({ '--x': x }) as CSSProperties

  return (
    <div className={`ground-inverse ${styles.band}`}>
      <div className={styles.intro} ref={intro}>
        <h1>Building NextSet</h1>
        <p>
          I’m building a workout app that your AI can coach. Follow the ball from my back injury to today,
          mistakes included.
        </p>
      </div>

      <div className={styles.buttons}>
        <button type="button" className="btn btn--primary" onClick={() => void play()}>
          {playing ? 'Pause' : ended ? 'Play again' : 'Play the rally'}
        </button>
        <button type="button" className={styles.step} onClick={() => step(-1)} disabled={active === 0} aria-label="Previous stop">
          <svg viewBox="0 0 18 18" aria-hidden="true">
            <path d="M11 4 6 9l5 5" />
          </svg>
        </button>
        <button type="button" className={styles.step} onClick={() => step(1)} disabled={active === last} aria-label="Next stop">
          <svg viewBox="0 0 18 18" aria-hidden="true">
            <path d="m7 4 5 5-5 5" />
          </svg>
        </button>
      </div>

      <div className={styles.stage}>
        <div
          ref={scroller}
          className={styles.scroller}
          tabIndex={0}
          role="region"
          aria-label="NextSet timeline. Use the left and right arrow keys to move."
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onClickCapture={onClickCapture}
          onDragStart={(e) => e.preventDefault()}
        >
          <div className={styles.strip}>
            <div className={styles.track} ref={track} style={{ '--end': end } as CSSProperties}>
              <svg className={styles.flights} viewBox={`0 0 ${end} ${VIEW}`} preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <clipPath id="travelled">
                    <rect ref={travelled} x="0" y="-100" width="0" height={VIEW + 200} />
                  </clipPath>
                </defs>
                {flights.map((f) => (
                  <path key={f.x} d={pathOf(f)} />
                ))}
                <g clipPath="url(#travelled)" className={styles.travelled}>
                  {flights.map((f) => (
                    <path key={f.x} d={pathOf(f)} />
                  ))}
                </g>
              </svg>
              <ol className={styles.stops}>
                {stops.map((s, i) => (
                  <li
                    key={s.id}
                    className={styles.stop}
                    style={at(s.x)}
                    data-kind={s.kind}
                    aria-current={i === active ? 'step' : undefined}
                    onFocus={(e) => onFocus(e, i)}
                  >
                    <p className={styles.date}>
                      <time dateTime={s.date}>{day(s.date)}</time>
                      {s.kind === 'post' && <span>{s.minutes} min read</span>}
                    </p>
                    <h2>{s.kind === 'post' ? <a href={s.link.href}>{s.title}</a> : s.title}</h2>
                    {s.text && <p>{s.text}</p>}
                    {s.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={s.image} alt="" loading="lazy" style={{ objectPosition: s.imagePosition }} />
                    )}
                    {s.kind === 'moment' && s.link && (
                      <a className={styles.link} href={s.link.href} aria-label={`${s.link.label}: ${s.title}`}>
                        {s.link.label}
                      </a>
                    )}
                  </li>
                ))}
                <li
                  className={styles.stop}
                  style={at(end)}
                  data-kind="open"
                  aria-current={active === last ? 'step' : undefined}
                  onFocus={(e) => onFocus(e, last)}
                >
                  <h2>Still in the air</h2>
                  <p>I work on NextSet almost daily, so there’s more coming.</p>
                  <p className={styles.links}>
                    <a className={styles.boxed} href="https://gonextset.com/?ref=blog">
                      Try NextSet
                    </a>
                    <a className={styles.link} href="/feed.xml">
                      Follow by RSS
                    </a>
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </div>

        <div className={styles.air} ref={sky} aria-hidden="true">
          <button
            ref={ball}
            type="button"
            tabIndex={-1}
            className={styles.ball}
            onClick={() => (active === last ? goTo(0) : step(1))}
          >
            <svg viewBox="0 0 40 40">
              <circle cx="20" cy="20" r="20" />
              <path d="M7 5.5C14 13 14 27 7 34.5M33 5.5C26 13 26 27 33 34.5" />
            </svg>
          </button>
        </div>
      </div>

      <div className={styles.more}>
        <ul className={styles.months} aria-label="Jump to">
          {months.map((m) => (
            <li key={m.index}>
              <button type="button" aria-pressed={m.index === activeMonth} onClick={() => goTo(m.index)}>
                {format(parseISO(m.date), m.index === 0 || m.date.slice(5, 7) === '01' ? 'MMM yyyy' : 'MMM')}
              </button>
            </li>
          ))}
          <li>
            <button type="button" onClick={() => goTo(last - 1)}>
              Latest
            </button>
          </li>
        </ul>
        <p className={styles.note}>The longer the gap, the higher the ball flies.</p>
      </div>
    </div>
  )
}
