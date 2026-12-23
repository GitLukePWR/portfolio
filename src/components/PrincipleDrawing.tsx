import type { CSSProperties, ReactNode } from 'react'
import type { Principle } from '../content/types'

type Figure = Principle['figure']

/** Later parts arrive slightly after earlier ones when a drawing appears. */
function Part({ step, children }: { step: number; children: ReactNode }) {
  return (
    <g className="drawing-part" style={{ '--step': step } as CSSProperties}>
      {children}
    </g>
  )
}

/** The same thing with a little added each time, drawn from the outside in. */
const layers = [5, 4, 3, 2, 1, 0]

/** Drawn in a 240 by 180 field. Orange marks the point of each one. */
const drawings: Record<Figure, ReactNode> = {
  'before-after': (
    <>
      <Part step={0}>
        <text x={0} y={30}>Before</text>
        <rect y={38} width={240} height={36} className="is-solid" />
      </Part>
      <Part step={1}>
        <text x={0} y={106}>After</text>
        <rect y={114} width={84} height={36} className="is-solid" />
      </Part>
      <Part step={2}>
        <rect x={90} y={114} width={150} height={36} className="is-signal" />
        <text x={165} y={136} className="is-inside">Time saved</text>
      </Part>
    </>
  ),
  'strip-back': (
    <>
      <Part step={3}>
        <rect y={130} width={240} height={46} className="is-signal" />
        <text x={120} y={157} className="is-inside">What’s true</text>
      </Part>
      <Part step={2}>
        <rect x={44} y={88} width={188} height={32} className="is-dashed" />
        <text x={138} y={108} textAnchor="middle">Assumption</text>
      </Part>
      <Part step={1}>
        <rect x={8} y={46} width={190} height={32} className="is-dashed" />
        <text x={103} y={66} textAnchor="middle">Habit</text>
      </Part>
      <Part step={0}>
        <rect x={34} y={4} width={170} height={32} className="is-dashed" />
        <text x={119} y={24} textAnchor="middle">Guess</text>
      </Part>
    </>
  ),
  door: (
    <>
      <Part step={0}>
        <path d="M66 154V20H138V154" className="is-line" />
        <path d="M66 20L22 36V174L66 154Z" className="is-solid" />
        <rect x={29} y={100} width={6} height={12} fill="var(--color-ink)" />
      </Part>
      <Part step={1}>
        <path d="M88 72H206" className="is-line is-line-signal" />
        <path d="M202 58L226 72L202 86Z" className="is-signal" />
        <text x={156} y={56}>Try it</text>
      </Part>
      <Part step={2}>
        <path d="M228 118H110" className="is-line" />
        <path d="M114 104L90 118L114 132Z" className="is-solid" />
        <text x={156} y={142}>Undo it</text>
      </Part>
    </>
  ),
  conversation: (
    <>
      <Part step={0}>
        <path d="M0 10H156V66H44L20 90V66H0Z" className="is-solid" />
        <text x={78} y={42} className="is-inside">Here’s what I think.</text>
      </Part>
      <Part step={2}>
        <path d="M76 96H240V150H218V174L192 150H76Z" className="is-signal" />
        <text x={158} y={127} className="is-inside">Have you seen this?</text>
      </Part>
    </>
  ),
  layers: (
    <>
      {layers.map((layer) => (
        <Part key={layer} step={layer}>
          <rect
            x={1.5}
            y={88 - layer * 13}
            width={104 + layer * 17}
            height={76 + layer * 13}
            className={layer === 5 ? 'is-signal' : 'is-solid'}
            stroke="var(--color-deep)"
            strokeWidth={3}
          />
        </Part>
      ))}
      <Part step={0}>
        <text x={52} y={130} className="is-inside">It works</text>
      </Part>
      <Part step={5}>
        <text x={198} y={40}>Today</text>
      </Part>
    </>
  ),
  recovery: (
    <>
      <Part step={0}>
        <path d="M0 58H66L82 118H124" className="is-line" />
        <text x={0} y={42}>Running</text>
        <text x={102} y={144} textAnchor="middle">It breaks</text>
      </Part>
      <Part step={1}>
        <path d="M123 118L142 58H220" className="is-line is-line-signal" />
        <path d="M216 44L240 58L216 72Z" className="is-signal" />
        <text x={240} y={34} textAnchor="end">Working again</text>
      </Part>
      <Part step={3}>
        <path d="M190 72V126" className="is-dashed" />
        <text x={240} y={144} textAnchor="end">Find out why</text>
      </Part>
    </>
  ),
}

/** Hidden from assistive technology: the text beside it says the same thing. */
export function PrincipleDrawing({
  figure,
  active = true,
  className = '',
}: {
  figure: Figure
  active?: boolean
  className?: string
}) {
  return (
    <svg
      viewBox="-3 -3 246 186"
      aria-hidden="true"
      data-active={active}
      className={`drawing ${className}`}
    >
      {drawings[figure]}
    </svg>
  )
}
