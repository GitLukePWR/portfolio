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
  // Cost first, below the line. Then the return climbs past it.
  return: [
    [0, 54, 16, 28],
    [20.8, 54, 16, 15],
    [41.6, 45, 16, 9, 'signal'],
    [62.4, 32, 16, 22, 'signal'],
    [83.2, 17, 16, 37, 'signal'],
    [104, 0, 16, 54, 'signal'],
  ],
  // Assumptions stacked up on the one thing that is known.
  base: [
    [26, 2, 62, 9, 'outline'],
    [8, 16, 84, 9, 'outline'],
    [34, 30, 80, 9, 'outline'],
    [2, 44, 74, 9, 'outline'],
    [18, 58, 96, 9, 'outline'],
    [0, 72, 120, 16, 'signal'],
  ],
  // One bar has moved across. Its old place is still there to go back to.
  door: [
    [0, 4, 56, 12],
    [0, 21, 56, 12],
    [0, 38, 56, 12, 'outline'],
    [64, 38, 56, 12, 'signal'],
    [0, 55, 56, 12],
    [0, 72, 56, 12],
  ],
  // A solid view, with one place deliberately left open.
  opening: [
    [0, 6, 36, 36],
    [42, 6, 36, 36],
    [84, 6, 36, 36, 'open'],
    [0, 48, 36, 36],
    [42, 48, 36, 36],
    [84, 48, 36, 36],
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
  // Everything around it shifts. One bar stays put.
  steady: [
    [0, 22, 16, 48, 'outline'],
    [20.8, 2, 16, 40, 'outline'],
    [41.6, 40, 16, 46, 'outline'],
    [62.4, 6, 16, 78, 'signal'],
    [83.2, 30, 16, 34, 'outline'],
    [104, 10, 16, 58, 'outline'],
  ],
}

const dashed = { fill: 'var(--color-deep)', fillOpacity: 0, strokeOpacity: 1 }
const fills = {
  plain: { fill: 'var(--color-ground)', fillOpacity: 1, strokeOpacity: 0 },
  signal: { fill: 'var(--color-signal)', fillOpacity: 1, strokeOpacity: 0 },
  outline: dashed,
  open: dashed,
}

/** Reference lines: break-even for the return, and the target being closed in on. */
const lines: { figure: Figure; from: [number, number]; to: [number, number] }[] = [
  { figure: 'return', from: [0, 54], to: [120, 54] },
  { figure: 'closer', from: [104.5, 0], to: [104.5, 88] },
]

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
      {lines.map(({ figure: owner, from, to }) => (
        <m.line
          key={owner}
          x1={from[0]}
          y1={from[1]}
          x2={to[0]}
          y2={to[1]}
          stroke="var(--color-pale)"
          strokeWidth={0.8}
          initial={false}
          animate={{ opacity: figure === owner ? 1 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.4 }}
        />
      ))}
    </svg>
  )
}
