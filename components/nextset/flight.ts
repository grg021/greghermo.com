import { JourneyStop } from '../../lib/journey'

/* The ball's flight, shared by the timeline on /nextset and the small one on the homepage. */
export type Flight = { x: number; length: number; height: number; open?: boolean }

export const VIEW = 1000 // height of the flight drawing's own units; the CSS sets the real height
const OPEN_HEIGHT = 0.62

export function flightsOf(stops: Pick<JourneyStop, 'x' | 'height'>[], end: number): Flight[] {
  return stops.map((s, i) => {
    const next = stops[i + 1]
    return next
      ? { x: s.x, length: next.x - s.x, height: s.height }
      : { x: s.x, length: end - s.x, height: OPEN_HEIGHT, open: true }
  })
}

/** 0 on the ground, 1 at the top of the tallest flight */
export function altitude(flights: Flight[], x: number) {
  const f = flights.findLast((flight) => flight.x <= x) ?? flights[0]
  const t = Math.min(Math.max((x - f.x) / f.length, 0), 1)
  return f.open ? f.height * (1 - (1 - t) ** 2) : 4 * f.height * t * (1 - t)
}

// A quadratic curve's control point sits at twice the height the curve reaches
export const pathOf = (f: Flight) => {
  const y = (h: number) => VIEW - h * VIEW
  return f.open
    ? `M${f.x} ${VIEW} Q${f.x + f.length / 2} ${y(f.height)} ${f.x + f.length} ${y(f.height)}`
    : `M${f.x} ${VIEW} Q${f.x + f.length / 2} ${y(2 * f.height)} ${f.x + f.length} ${VIEW}`
}
