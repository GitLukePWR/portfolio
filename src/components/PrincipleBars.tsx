import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import type { Principle } from '../content/types'

type Figure = Principle['figure'] | 'rest'
type Bar = [x: number, y: number, width: number, height: number, look?: 'signal' | 'outline' | 'open']

/**
 * The same six bars, arranged to show each idea. Units are a 120 by 90 field.
 * Orange marks the one thing each drawing is about.
 */
const arrangements: Record<Figure, Bar[]> = {
  // Where the bars wait before any principle is reached.
  rest: [
    [0, 4, 120, 10],
    [0, 18, 120, 10],
    [0, 32, 120, 10],
    [0, 46, 120, 10],
    [0, 60, 120, 10],
    [0, 74, 120, 10],
  ],
  // Three jobs. Pale is the time each one still takes, orange is the time given back.
  return: [
    [0, 6, 44, 20],
    [48, 6, 72, 20, 'signal'],
    [0, 35, 26, 20],
    [30, 35, 90, 20, 'signal'],
    [0, 64, 60, 20],
    [64, 64, 56, 20, 'signal'],
  ],
  // The problem broken into parts. Assumptions drop out and what is true is left.
  parts: [
    [0, 4, 46, 24, 'outline'],
    [51, 4, 69, 24, 'outline'],
    [0, 33, 28, 51, 'outline'],
    [33, 33, 50, 30, 'signal'],
    [88, 33, 32, 51, 'outline'],
    [33, 68, 50, 16, 'outline'],
  ],
  // Through the gap in the wall, with the way back still open. Each side of the
  // wall is two overlapping bars.
  door: [
    [53, 0, 14, 16],
    [53, 14, 14, 16],
    [0, 35, 47, 18, 'outline'],
    [73, 35, 47, 18, 'signal'],
    [53, 58, 14, 16],
    [53, 72, 14, 16],
  ],
  // My view has a gap in it. Someone else is holding the piece that fits.
  gap: [
    [0, 4, 34, 26],
    [39, 4, 34, 26, 'open'],
    [86, 4, 34, 26, 'signal'],
    [0, 35, 34, 26],
    [39, 35, 34, 26],
    [0, 66, 73, 18],
  ],
  // It already works. Each version is one small, even step up from the last.
  steps: [
    [0, 49, 16, 37],
    [20.8, 41, 16, 45],
    [41.6, 33, 16, 53],
    [62.4, 25, 16, 61],
    [83.2, 17, 16, 69],
    [104, 9, 16, 77, 'signal'],
  ],
  // The support that broke has been replaced, and it carries the load again.
  repair: [
    [0, 6, 120, 14],
    [0, 24, 15, 60],
    [26.25, 24, 15, 60],
    [52.5, 24, 15, 60],
    [78.75, 24, 15, 60, 'signal'],
    [105, 24, 15, 60],
  ],
}

const dashed = { fill: 'var(--color-deep)', fillOpacity: 0, strokeOpacity: 1 }
const fills = {
  plain: { fill: 'var(--color-ground)', fillOpacity: 1, strokeOpacity: 0 },
  signal: { fill: 'var(--color-signal)', fillOpacity: 1, strokeOpacity: 0 },
  outline: dashed,
  open: dashed,
}

export function PrincipleBars({ figure, className }: { figure: Figure; className?: string }) {
  const reducedMotion = useReducedMotion()

  return (
    <svg viewBox="-1 -1 122 92" aria-hidden="true" className={className}>
      {arrangements[figure].map(([x, y, width, height, look], index) => (
        <m.rect
          key={index}
          stroke={look === 'open' ? 'var(--color-signal)' : 'var(--color-ground)'}
          strokeWidth={0.8}
          strokeDasharray="2.4 2"
          initial={false}
          animate={{ attrX: x, attrY: y, width, height, ...fills[look ?? 'plain'] }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 0.75, delay: index * 0.045, ease: [0.3, 0.1, 0.1, 1] }
          }
        />
      ))}
    </svg>
  )
}
