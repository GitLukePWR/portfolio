import { animate, useMotionValue, useMotionValueEvent, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { countWord, sentenceCase } from '../lib/words'
import {
  dayNames,
  days,
  leadTimes,
  orders,
  parts,
  products,
  recipes,
  type Part,
  type Product,
} from '../planner/data'
import { cellKey, explode, schedule, type PlannedPart } from '../planner/planner'
import { FurniturePiece } from './FurniturePiece'
import { furniture } from './furniture'
import './planner-figure.css'

const requirements = explode(orders)
const cells = schedule(requirements, leadTimes)

/** Milliseconds. Matches the fade on .planner-next. */
const fadeOut = 350

const plurals: Record<Product | Part, string> = {
  Desk: 'desks',
  Bench: 'benches',
  Drawer: 'drawers',
  Panel: 'panels',
  Leg: 'legs',
}

const count = (quantity: number, item: Product | Part) =>
  `${quantity} ${quantity === 1 ? item.toLowerCase() : plurals[item]}`

const takes = (part: Part) => `${leadTimes[part]} day${leadTimes[part] === 1 ? '' : 's'}`

/** Which of an order's parts this is, counting across its row. */
const slotOf = (order: number, part: Part) =>
  requirements.filter((item) => item.order === order).findIndex((item) => item.part === part)

const list = (items: string[]) => new Intl.ListFormat('en-GB').format(items)

/** For example, "Each desk needs 1 drawer, 1 panel and 4 legs." */
const recipe = (product: Product) =>
  `Each ${product.toLowerCase()} needs ${list(
    parts.flatMap((part) => {
      const each = recipes[product][part]
      return each ? [count(each, part)] : []
    }),
  )}.`

/** Why a part is on its day. Everything in one cell is due on the same day. */
const reason = ({ part, sources }: PlannedPart) => {
  const due = dayNames[sources[0]!.due]
  const uses = sources.map(({ order }) => count(orders[order]!.quantity, orders[order]!.product))
  return `They take ${takes(part)}, so they’ll be ready for ${due}’s ${list(uses)}.`
}

type Step = 'ordered' | 'parts' | 'planned'

/** Each step has one button, which runs the next piece of the working. */
const actions = { ordered: 'Split into parts', parts: 'Plan the week' }

/** What each step shows. It changes when the button is pressed, then stays put. */
const summaries: Record<Step, { title: string; detail: string }> = {
  ordered: {
    title: '1. The orders',
    detail: `${sentenceCase(countWord(orders.length))} orders have to be finished by Thursday or Friday.`,
  },
  parts: {
    title: '2. The parts to make',
    detail: products.map(recipe).join(' '),
  },
  planned: {
    title: '3. The plan',
    detail: 'Orange is when an order is due. Green is how many parts to start that day.',
  },
}

/** Where a box sits in the plan. Products come first, then parts. */
const place = (row: number, due: number, lead = 0) => ({
  '--row': row,
  '--due': due,
  '--lead': lead,
})

export function PlannerFigure() {
  const figure = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const [step, setStep] = useState<Step>('ordered')
  const [leaving, setLeaving] = useState(false)
  const [running, setRunning] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const t = useMotionValue(0)

  const isPlan = step === 'planned'
  const current = isPlan
    ? cells.find((cell) => cellKey(cell.part, cell.day) === selected)
    : undefined
  const tabStop = current ? selected : cellKey(cells[0]!.part, cells[0]!.day)

  useMotionValueEvent(t, 'change', (value) => {
    figure.current?.style.setProperty('--t', value.toFixed(4))
  })

  useEffect(() => () => t.stop(), [t])

  const runNext = async () => {
    if (running || step === 'planned') return
    const next = step === 'ordered' ? 'parts' : 'planned'
    setRunning(true)

    if (reducedMotion) {
      t.set(next === 'parts' ? 1 : 3)
    } else if (next === 'parts') {
      await animate(t, 1, { duration: 1.3 * orders.length, ease: 'linear' })
    } else {
      await animate(t, 2, { duration: 1, ease: 'linear' })
      await animate(t, 3, { duration: 0.5 * parts.length, delay: 0.8, ease: 'linear' })
      // Fade the button out, so the plan's controls can fade in where it was.
      setLeaving(true)
      await new Promise((resolve) => setTimeout(resolve, fadeOut))
      setLeaving(false)
    }

    setRunning(false)
    setStep(next)
    // The button goes once the plan is ready, so hand its focus on.
    if (next === 'planned') stageRef.current?.focus({ preventScroll: true })
  }

  const startAgain = () => {
    t.set(0)
    setStep('ordered')
    setSelected(null)
    stageRef.current?.focus({ preventScroll: true })
  }

  /** One tab stop for the whole plan. Arrow keys move between parts. */
  const onCellKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const all = figure.current?.querySelectorAll<HTMLElement>('.planner-cell')
    all?.[index + step]?.focus()
  }

  const summary = summaries[!running ? step : step === 'ordered' ? 'parts' : 'planned']

  return (
    <figure ref={figure} className="planner" aria-labelledby="planner-title">
      <div className="mb-7">
        <h2 id="planner-title" className="title">
          Try one: plan a furniture workshop’s week.
        </h2>
        <p className="mt-1 text-(--fg-soft)">
          The workshop has orders to finish. This tool works out which parts to make, and which day
          to start them.
        </p>
      </div>
      <div className="planner-status" aria-live="polite">
        <div key={summary.title} className="planner-appear">
          <p className="font-semibold">{summary.title}</p>
          <p className="text-small text-(--fg-soft)">{summary.detail}</p>
        </div>
      </div>

      <div
        ref={stageRef}
        className="planner-stage"
        tabIndex={-1}
        data-ready={isPlan ? '' : undefined}
        role="group"
        aria-label="The plan, by part and day"
      >
        {days.map((day, index) => (
          <span
            key={day}
            className="planner-day"
            aria-hidden="true"
            style={{ '--day': index } as CSSProperties}
          >
            {day}
          </span>
        ))}
        {[...products, ...parts].map((label, row) => (
          <div
            key={label}
            className="planner-line"
            data-first-part={row === products.length ? '' : undefined}
            aria-hidden="true"
            style={{ '--row': row } as CSSProperties}
          >
            <span>{sentenceCase(plurals[label])}</span>
            <small style={{ '--part': row - products.length } as CSSProperties}>
              {row < products.length ? 'due' : `take ${takes(label as Part)}`}
            </small>
          </div>
        ))}

        {/* The parts sit under their order, and show as it draws back. */}
        {requirements.map(({ order, part, quantity, due }, index) => (
          <div
            key={`${order}-${part}`}
            className="planner-box"
            data-kind="part"
            aria-hidden="true"
            style={
              {
                '--order': order,
                '--slot': slotOf(order, part),
                '--i': index,
                ...place(products.length + parts.indexOf(part), due, leadTimes[part]),
              } as CSSProperties
            }
          >
            <span data-text="name">{sentenceCase(plurals[part])}</span>
            <span data-text="quantity">{quantity}</span>
          </div>
        ))}
        {orders.map(({ product, day, quantity }, index) => (
          <div
            key={index}
            className="planner-box"
            data-kind="order"
            style={
              {
                '--order': index,
                '--i': index * 2,
                ...place(products.indexOf(product), day),
              } as CSSProperties
            }
            data-dim={
              current && !current.sources.some((source) => source.order === index) ? '' : undefined
            }
          >
            <span className="sr-only">{`${count(quantity, product)}, due ${dayNames[day]}`}</span>
            <span data-text="name" aria-hidden="true">
              {sentenceCase(plurals[product])}, due {days[day]}
            </span>
            <span data-text="quantity" aria-hidden="true">
              {quantity}
            </span>
          </div>
        ))}

        {/* Each order's finished product, which comes apart into the boxes above. */}
        {orders.flatMap(({ product }, order) =>
          furniture[product].map((piece, index) => (
            <FurniturePiece
              key={`${order}-${index}`}
              piece={piece}
              order={order}
              slot={slotOf(order, piece.part)}
            />
          )),
        )}

        {cells.map((cell, index) => {
          const key = cellKey(cell.part, cell.day)
          return (
            <button
              key={key}
              type="button"
              className="planner-cell"
              disabled={!isPlan}
              tabIndex={key === tabStop ? 0 : -1}
              aria-pressed={key === selected}
              aria-label={`Start ${count(cell.quantity, cell.part)} on ${dayNames[cell.day]}`}
              style={
                place(
                  products.length + parts.indexOf(cell.part),
                  cell.day + leadTimes[cell.part],
                  leadTimes[cell.part],
                ) as CSSProperties
              }
              onClick={() => setSelected(key === selected ? null : key)}
              onKeyDown={(event) => onCellKeyDown(event, index)}
            >
              {cell.quantity}
            </button>
          )
        })}
      </div>

      <div className="planner-tools">
        {step !== 'planned' ? (
          <button
            type="button"
            className="planner-next"
            data-leaving={leaving ? '' : undefined}
            data-needs-script
            aria-disabled={running}
            onClick={runNext}
          >
            {actions[step]}
          </button>
        ) : (
          <p aria-live="polite">
            {current ? (
              <>
                <strong className="font-semibold">
                  Start {count(current.quantity, current.part)} on {dayNames[current.day]}.
                </strong>{' '}
                {reason(current)}
              </>
            ) : (
              'Select a green box to see why it’s on that day.'
            )}
          </p>
        )}
      </div>

      <figcaption className="mt-4 text-small text-(--fg-soft)">
        The workshop is made up. The planning is real, and runs in your browser.{' '}
        {isPlan && (
          <button
            type="button"
            className="planner-appear planner-again cursor-pointer"
            onClick={startAgain}
          >
            Start again
          </button>
        )}
      </figcaption>
    </figure>
  )
}
