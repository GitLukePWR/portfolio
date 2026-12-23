import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import type { Principle } from '../content/types'

type Figure = Principle['figure'] | 'rest'
type Bar = [x: number, y: number, width: number, height: number, look?: 'signal' | 'outline']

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
  // A small request sits on top of something much larger.
  beneath: [
    [46, 6, 20, 9],
    [30, 21, 58, 13, 'signal'],
    [18, 34, 84, 13, 'signal'],
    [8, 47, 104, 13, 'signal'],
    [0, 60, 120, 13, 'signal'],
    [0, 73, 120, 13, 'signal'],
  ],
  // Even spacing, with an obvious place for the next piece.
  orderly: [
    [0, 6, 36, 36],
    [42, 6, 36, 36],
    [84, 6, 36, 36],
    [0, 48, 36, 36],
    [42, 48, 36, 36],
    [84, 48, 36, 36, 'signal'],
  ],
  // Five small repeats replaced by one long run.
  repeat: [
    [0, 14, 18, 18],
    [25.5, 14, 18, 18],
    [51, 14, 18, 18],
    [76.5, 14, 18, 18],
    [102, 14, 18, 18],
    [0, 46, 120, 30, 'signal'],
  ],
  // One record pulled out of the row. Its gap is left showing.
  held: [
    [0, 14, 20, 28],
    [25, 14, 20, 28],
    [75, 14, 20, 28],
    [100, 14, 20, 28],
    [50, 14, 20, 28, 'outline'],
    [50, 52, 20, 28, 'signal'],
  ],
  // Each attempt gets nearer to the line.
  closer: [
    [0, 4, 34, 10],
    [0, 18, 62, 10],
    [0, 32, 80, 10],
    [0, 46, 92, 10],
    [0, 60, 100, 10],
    [0, 74, 104, 10, 'signal'],
  ],
  // The narrow step sets the pace for the rest.
  constraint: [
    [0, 8, 18, 74],
    [20.4, 8, 18, 74],
    [40.8, 8, 18, 74],
    [61.2, 33, 18, 24, 'signal'],
    [81.6, 8, 18, 74],
    [102, 8, 18, 74],
  ],
}

const fills = {
  plain: { fill: 'var(--color-ground)', fillOpacity: 1, strokeOpacity: 0 },
  signal: { fill: 'var(--color-signal)', fillOpacity: 1, strokeOpacity: 0 },
  outline: { fill: 'var(--color-deep)', fillOpacity: 0, strokeOpacity: 1 },
}

export function PrincipleBars({ figure, className }: { figure: Figure; className?: string }) {
  const reducedMotion = useReducedMotion()

  return (
    <svg viewBox="-1 -1 122 92" aria-hidden="true" className={className}>
      <m.line
        x1={104.5}
        x2={104.5}
        y1={0}
        y2={88}
        stroke="var(--color-pale)"
        strokeWidth={0.8}
        initial={false}
        animate={{ opacity: figure === 'closer' ? 1 : 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.4 }}
      />
      {arrangements[figure].map(([x, y, width, height, look], index) => (
        <m.rect
          key={index}
          stroke="var(--color-ground)"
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
