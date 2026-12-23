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

const coins = [0, 1, 2, 3, 4, 5]
const steps = [0, 1, 2, 3, 4, 5]

/**
 * Drawn in a 240 by 180 field, with no words: each one has to make sense on
 * its own. Orange marks the point of it.
 */
const drawings: Record<Figure, ReactNode> = {
  // One coin in, a stack of them back.
  coins: (
    <>
      <Part step={0}>
        <rect x={8} y={132} width={66} height={14} rx={7} className="is-solid" />
      </Part>
      <Part step={1}>
        <path d="M92 139H124" className="is-line" />
        <path d="M122 130L138 139L122 148Z" className="is-solid" />
      </Part>
      {coins.map((coin) => (
        <Part key={coin} step={2 + coin}>
          <rect x={160} y={132 - coin * 19} width={66} height={14} rx={7} className="is-signal" />
        </Part>
      ))}
    </>
  ),
  // A tangle becomes one straight line.
  untangle: (
    <>
      <Part step={0}>
        <path
          d="M6 92C40 20 96 40 70 96S8 150 34 74 112 60 92 118 26 128 58 62 110 84 120 92"
          className="is-line"
        />
      </Part>
      <Part step={3}>
        <path d="M119 92H218" className="is-line is-line-signal" />
        <path d="M216 81L236 92L216 103Z" className="is-signal" />
      </Part>
    </>
  ),
  // A way through, and a way back.
  door: (
    <>
      <Part step={0}>
        <path d="M66 154V20H138V154" className="is-line" />
        <path d="M66 20L22 36V174L66 154Z" className="is-solid" />
        <rect x={29} y={100} width={6} height={12} fill="var(--color-deep)" />
      </Part>
      <Part step={1}>
        <path d="M88 72H202" className="is-line is-line-signal" />
        <path d="M200 61L220 72L200 83Z" className="is-signal" />
      </Part>
      <Part step={3}>
        <path d="M220 112H106" className="is-line is-line-signal" />
        <path d="M108 101L88 112L108 123Z" className="is-signal" />
      </Part>
    </>
  ),
  // I say something. Someone answers with a better idea.
  conversation: (
    <>
      <Part step={0}>
        <path d="M8 10H142V82H58L34 106V82H8Z" className="is-solid" />
        <path d="M28 36H112M28 54H84" className="is-line is-line-light" />
      </Part>
      <Part step={3}>
        <path
          d="M112 66H232V150H210V174L186 150H112Z"
          className="is-signal"
          stroke="var(--color-deep)"
          strokeWidth={5}
        />
        <circle cx={172} cy={100} r={18} fill="var(--color-ink)" />
        <path d="M164 112H180V124H164ZM166 128H178V133H166Z" fill="var(--color-ink)" />
      </Part>
    </>
  ),
  // Small, even steps up.
  steps: (
    <>
      {steps.map((step) => (
        <Part key={step} step={step}>
          <rect
            x={3 + step * 40}
            y={106 - step * 16}
            width={34}
            height={52 + step * 16}
            className={step === 5 ? 'is-signal' : 'is-solid'}
          />
        </Part>
      ))}
    </>
  ),
  // Look closely at the break before mending it.
  cause: (
    <>
      <Part step={0}>
        <path d="M4 58H104L92 72L110 84L98 98H4Z" className="is-solid" />
        <path d="M118 58H236V98H112L124 84L106 72Z" className="is-solid" />
      </Part>
      <Part step={3}>
        <circle cx={108} cy={78} r={48} className="is-line is-line-signal is-line-heavy" />
        <path d="M143 113L190 160" className="is-line is-line-signal is-line-handle" />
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
