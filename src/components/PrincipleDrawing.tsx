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

const crossedOff = [150, 112, 136]
const steps = [0, 1, 2, 3, 4, 5]

/**
 * Drawn in a 240 by 180 field, with no words: each one has to make sense on
 * its own. Orange marks the point of it.
 */
const drawings: Record<Figure, ReactNode> = {
  // A small effort, outweighed by what comes back.
  scales: (
    <>
      <Part step={0}>
        <path d="M120 108L142 162H98Z" className="is-solid" />
        <rect x={12} y={101} width={216} height={7} transform="rotate(9 120 106)" className="is-solid" />
      </Part>
      <Part step={1}>
        <rect x={22} y={73} width={28} height={28} transform="rotate(9 120 106)" className="is-solid" />
      </Part>
      <Part step={3}>
        <rect x={146} y={29} width={72} height={72} transform="rotate(9 120 106)" className="is-signal" />
      </Part>
    </>
  ),
  // Cross off what isn't true and keep what is.
  checklist: (
    <>
      {crossedOff.map((width, row) => (
        <Part key={row} step={row}>
          <g transform={`translate(0 ${row * 44})`}>
            <path d="M22 18L42 38M42 18L22 38" className="is-line is-line-heavy" />
            <rect x={66} y={23} width={width} height={10} className="is-solid" />
          </g>
        </Part>
      ))}
      <Part step={4}>
        <path d="M18 158L30 170L50 146" className="is-line is-line-signal is-line-heavy" />
        <rect x={66} y={152} width={160} height={12} className="is-signal" />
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
