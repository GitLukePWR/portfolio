import { animate, useMotionValue, useMotionValueEvent, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { countWord, sentenceCase } from '../lib/words'
import {
  dayNames,
  days,
  defaultLeadTimes,
  orders,
  parts,
  products,
  type Part,
} from '../planner/data'
import { cellKey, explode, longestLeadTime, schedule, type Overrides } from '../planner/planner'
import './planner-figure.css'

const requirements = explode(orders)
const maxLeadTime = longestLeadTime(orders)
const quantityStep = 5

/** Milliseconds. Matches the fade on .planner-next. */
const fadeOut = 350

const plural = (count: number, noun: string) => `${count} ${noun}${count === 1 ? '' : 's'}`

type Step = 'ordered' | 'parts' | 'planned'

/** Each step has one button, which runs the next piece of the working. */
const actions = {
  ordered: { label: 'Work out the parts', running: 'Working out the parts…' },
  parts: { label: 'Add the lead times', running: 'Adding the lead times…' },
}

const summaries: Record<Step, string> = {
  ordered: `${sentenceCase(countWord(orders.length))} finished orders, due on Thursday and Friday.`,
  parts: 'That’s every part the orders need. Next, when to make them.',
  planned: 'Every part now starts early enough to be ready on time.',
}

const plurals = { Desk: 'desks', Bench: 'benches' }

/** For example, "Fri’s desks". */
const orderName = (index: number) =>
  `${days[orders[index]!.day]}’s ${plurals[orders[index]!.product]}`

/** What to say while the working runs. Time goes from 0 to 3, see the CSS. */
const narrate = (time: number) => {
  if (time < 1) return 'Each order breaks down into its parts.'
  if (time <= 2) return 'Each part is needed by the day its order is due.'
  return 'So each one moves earlier by its lead time.'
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
  const dialog = useRef<HTMLDialogElement>(null)
  const reducedMotion = useReducedMotion()
  const [step, setStep] = useState<Step>('ordered')
  const [leaving, setLeaving] = useState(false)
  const [narration, setNarration] = useState<string | null>(null)
  const [leadTimes, setLeadTimes] = useState(defaultLeadTimes)
  const [overrides, setOverrides] = useState<Overrides>({})
  const [selected, setSelected] = useState<string | null>(null)
  const [published, setPublished] = useState(false)
  const t = useMotionValue(0)

  const cells = schedule(requirements, leadTimes, overrides)
  const isPlan = step === 'planned'
  const current = isPlan
    ? cells.find((cell) => cellKey(cell.part, cell.day) === selected)
    : undefined
  const tabStop = current ? selected : cellKey(cells[0]!.part, cells[0]!.day)
  const mismatched = cells.filter((cell) => cell.quantity !== cell.required)

  const running = narration !== null

  useMotionValueEvent(t, 'change', (value) => {
    figure.current?.style.setProperty('--t', value.toFixed(4))
    if (t.isAnimating()) setNarration(narrate(value))
  })

  useEffect(() => () => t.stop(), [t])

  const runNext = async () => {
    if (running || step === 'planned') return
    const next = step === 'ordered' ? 'parts' : 'planned'

    if (reducedMotion) {
      t.set(next === 'parts' ? 1 : 3)
    } else if (next === 'parts') {
      setNarration(narrate(0))
      await animate(t, 1, { duration: 0.65 * orders.length, ease: 'linear' })
    } else {
      setNarration(narrate(1))
      await animate(t, 2, { duration: 1, ease: 'linear' })
      await animate(t, 3, { duration: 0.5 * parts.length, delay: 0.8, ease: 'linear' })
      // Fade the button out, so the plan's controls can fade in where it was.
      setLeaving(true)
      await new Promise((resolve) => setTimeout(resolve, fadeOut))
      setLeaving(false)
    }

    setNarration(null)
    setStep(next)
    // The button goes once the plan is ready, so hand its focus on.
    if (next === 'planned') stageRef.current?.focus({ preventScroll: true })
  }

  const startAgain = () => {
    t.set(0)
    setStep('ordered')
    setSelected(null)
    setOverrides({})
    setLeadTimes(defaultLeadTimes)
    setPublished(false)
    stageRef.current?.focus({ preventScroll: true })
  }

  const markChanged = () => setPublished(false)

  const changeQuantity = (by: number) => {
    if (!current || !selected) return
    setOverrides({
      ...overrides,
      [selected]: Math.max(0, current.quantity + by),
    })
    markChanged()
  }

  /** Moves every run of the part, so quantities set for the old days no longer apply. */
  const changeLeadTime = (part: Part, by: number) => {
    if (!current) return
    setLeadTimes({ ...leadTimes, [part]: leadTimes[part] + by })
    setOverrides(
      Object.fromEntries(Object.entries(overrides).filter(([key]) => !key.startsWith(`${part}-`))),
    )
    setSelected(cellKey(part, current.day - by))
    markChanged()
  }

  /** One tab stop for the whole plan. Arrow keys move between parts. */
  const onCellKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const all = figure.current?.querySelectorAll<HTMLElement>('.planner-cell')
    all?.[index + step]?.focus()
  }

  const publish = () => {
    dialog.current?.close()
    setPublished(true)
  }

  const difference = current ? current.quantity - current.required : 0

  return (
    <figure ref={figure} className="planner" aria-labelledby="planner-title">
      <div className="mb-7">
        <h2 id="planner-title" className="title">
          Here’s a small one to try.
        </h2>
        <p className="mt-1 text-(--fg-soft)">
          It works out which parts to make, and when, so every order is ready on time.
        </p>
      </div>
      <div className="planner-status" aria-live="polite">
        {current ? (
          <>
            <p className="font-semibold">
              {current.part}, {days[current.day]}: {current.quantity}
              {difference !== 0 &&
                ` (${Math.abs(difference)} ${difference < 0 ? 'short' : 'extra'})`}
            </p>
            <p className="text-small text-(--fg-soft)">
              {current.sources
                .map((source) => `${source.quantity} for ${orderName(source.order)}`)
                .join(', ')}
              .
            </p>
          </>
        ) : (
          <p key={narration ?? step} className="planner-appear font-semibold">
            {narration ?? summaries[step]}
          </p>
        )}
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
            <span>{label}</span>
            {row >= products.length && (
              <small style={{ '--part': row - products.length } as CSSProperties}>
                {plural(leadTimes[label as Part], 'day')}
              </small>
            )}
          </div>
        ))}

        {/* The parts sit under their order, and show as it draws back. */}
        {requirements.map(({ order, part, each, quantity, due }, index) => (
          <div
            key={`${order}-${part}`}
            className="planner-box"
            data-kind="part"
            aria-hidden="true"
            style={
              {
                '--order': order,
                '--slot': requirements.slice(0, index).filter((item) => item.order === order)
                  .length,
                '--i': index,
                ...place(products.length + parts.indexOf(part), due, leadTimes[part]),
              } as CSSProperties
            }
          >
            <span data-text="name">
              {part} <small>× {each}</small>
            </span>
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
            <span className="sr-only">{`${product}, ${quantity}, due ${days[day]}`}</span>
            <span data-text="name" aria-hidden="true">
              {product}, {days[day]}
            </span>
            <span data-text="quantity" aria-hidden="true">
              {quantity}
            </span>
          </div>
        ))}

        {cells.map((cell, index) => {
          const key = cellKey(cell.part, cell.day)
          const nth = cells.slice(0, index).filter((other) => other.part === cell.part).length
          return (
            <button
              key={`${cell.part}-${nth}`}
              type="button"
              className="planner-cell"
              disabled={!isPlan}
              tabIndex={key === tabStop ? 0 : -1}
              aria-pressed={key === selected}
              aria-label={`${cell.part}, ${days[cell.day]}, ${cell.quantity}${cell.quantity === cell.required ? '' : `, changed from ${cell.required}`}`}
              data-changed={cell.quantity === cell.required ? undefined : ''}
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
            {running ? actions[step].running : actions[step].label}
          </button>
        ) : current ? (
          <>
            <Stepper
              label="Quantity"
              value={String(current.quantity)}
              onLess={current.quantity > 0 ? () => changeQuantity(-quantityStep) : undefined}
              onMore={() => changeQuantity(quantityStep)}
            />
            <Stepper
              label="Lead time"
              value={plural(leadTimes[current.part], 'day')}
              onLess={
                leadTimes[current.part] > 0 ? () => changeLeadTime(current.part, -1) : undefined
              }
              onMore={
                leadTimes[current.part] < maxLeadTime
                  ? () => changeLeadTime(current.part, 1)
                  : undefined
              }
            />
          </>
        ) : (
          <p className="planner-appear text-(--fg-soft)">Select a part to change it.</p>
        )}
        {isPlan && (
          <button
            type="button"
            className="planner-publish planner-appear"
            aria-disabled={published}
            onClick={() => {
              if (published) return
              if (mismatched.length > 0) dialog.current?.showModal()
              else publish()
            }}
          >
            {published ? 'Published' : 'Publish'}
          </button>
        )}
        <span role="status" className="sr-only">
          {published &&
            `Plan published${mismatched.length ? ` with ${mismatched.length} changed` : ''}.`}
        </span>
      </div>

      <dialog
        ref={dialog}
        data-tone="pale"
        className="planner-dialog"
        aria-labelledby="planner-check"
      >
        <h3 id="planner-check" className="text-[1.375rem] leading-tight font-semibold">
          This plan doesn’t match the orders.
        </h3>
        <ul className="mt-4 grid gap-1">
          {mismatched.map(({ part, day, quantity, required }) => (
            <li key={part + day}>
              {quantity < required
                ? `You’re ${required - quantity} ${part.toLowerCase()}s short on ${dayNames[day]}.`
                : `You’re making ${quantity - required} more ${part.toLowerCase()}s than you need on ${dayNames[day]}.`}
            </li>
          ))}
        </ul>
        <p className="mt-4">Would you still like to publish?</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" data-quiet onClick={() => dialog.current?.close()}>
            Go back
          </button>
          <button type="button" onClick={publish}>
            Publish anyway
          </button>
        </div>
      </dialog>

      <figcaption className="mt-4 text-small text-(--fg-soft)">
        The products and numbers are invented. The planning is real, and runs in your browser.{' '}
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

interface StepperProps {
  label: string
  value: string
  /** Leave out at the limit. The button stays focusable, so the keyboard keeps its place. */
  onLess?: (() => void) | undefined
  onMore?: (() => void) | undefined
}

function Stepper({ label, value, onLess, onMore }: StepperProps) {
  return (
    <div className="planner-stepper" role="group" aria-label={label}>
      <span className="text-(--fg-soft)">{label}</span>
      <div>
        <button
          type="button"
          aria-label={`Less, ${label.toLowerCase()}`}
          aria-disabled={!onLess}
          onClick={onLess}
        >
          −
        </button>
        <output>{value}</output>
        <button
          type="button"
          aria-label={`More, ${label.toLowerCase()}`}
          aria-disabled={!onMore}
          onClick={onMore}
        >
          +
        </button>
      </div>
    </div>
  )
}
