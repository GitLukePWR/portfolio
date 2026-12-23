import {
  animate,
  inView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react'
import { countWord, sentenceCase } from '../lib/words'
import { days, defaultLeadTimes, orders, parts, products, type Part } from '../planner/data'
import { cellKey, explode, longestLeadTime, schedule, type Overrides } from '../planner/planner'
import './planner-figure.css'

const requirements = explode(orders)
const maxLeadTime = longestLeadTime(orders)
const quantityStep = 5

/** Milliseconds. Reading time covers the headline and introduction above. */
const readingTime = 10_000
const pauseBeforePlaying = 2000

const plural = (count: number, noun: string) => `${count} ${noun}${count === 1 ? '' : 's'}`

const stages = [
  {
    name: 'Ordered',
    summary: `${sentenceCase(countWord(orders.length))} finished orders, due on Thursday and Friday.`,
  },
  {
    name: 'Broken down',
    summary: 'Each order is broken down into the parts it needs.',
  },
  {
    name: 'Planned',
    summary: 'Every part is planned back from its order by its lead time.',
  },
]

const orderName = (index: number) =>
  `${orders[index]!.product.toLowerCase()} order on ${days[orders[index]!.day]}`

/** Where a box sits in the plan. Products come first, then parts. */
const place = (row: number, day: number) => ({ '--row': row, '--day': day })

export function PlannerFigure() {
  const figure = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const touched = useRef(false)
  const reducedMotion = useReducedMotion()
  const [stage, setStage] = useState(0)
  const [leadTimes, setLeadTimes] = useState(defaultLeadTimes)
  const [overrides, setOverrides] = useState<Overrides>({})
  const [selected, setSelected] = useState<string | null>(null)
  const [published, setPublished] = useState(false)
  const t = useMotionValue(0)

  const cells = schedule(requirements, leadTimes, overrides)
  const isPlan = stage === stages.length - 1
  const current = isPlan
    ? cells.find((cell) => cellKey(cell.part, cell.day) === selected)
    : undefined
  const tabStop = current ? selected : cellKey(cells[0]!.part, cells[0]!.day)
  const changedCells = cells.filter((cell) => cell.quantity !== cell.required).length

  useMotionValueEvent(t, 'change', (value) => {
    figure.current?.style.setProperty('--t', value.toFixed(4))
    if (input.current) input.current.value = String(value)
    setStage(Math.round(value))
  })

  const goTo = useCallback(
    (target: number) => {
      if (reducedMotion) {
        t.set(target)
        return
      }
      animate(t, target, {
        duration: 0.35 + Math.abs(target - t.get()) * 1.15,
        ease: [0.4, 0, 0.5, 1],
      })
    },
    [reducedMotion, t],
  )

  // Play once, when the reader gets here. If it is already in view on arrival,
  // leave time to read the introduction first. Taking the handle stops it for good.
  useEffect(() => {
    if (reducedMotion) {
      t.set(2)
      return
    }
    const timers: number[] = []
    const step = (target: number, delay: number) =>
      timers.push(window.setTimeout(() => !touched.current && goTo(target), delay))

    const stopWatching = inView(
      stageRef.current!,
      () => {
        stopWatching()
        const scrolledHere = window.scrollY > 0
        const wait = scrolledHere ? pauseBeforePlaying : readingTime - performance.now()
        step(1, wait)
        step(2, wait + 4500)
      },
      { amount: 0.9 },
    )
    return () => {
      stopWatching()
      timers.forEach(clearTimeout)
    }
  }, [goTo, reducedMotion, t])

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

  const onSliderKeyDown = (event: KeyboardEvent) => {
    const nearest = Math.round(t.get())
    const targets: Record<string, number> = {
      ArrowRight: nearest + 1,
      ArrowUp: nearest + 1,
      PageUp: nearest + 1,
      ArrowLeft: nearest - 1,
      ArrowDown: nearest - 1,
      PageDown: nearest - 1,
      Home: 0,
      End: 2,
    }
    const target = targets[event.key]
    if (target === undefined) return
    event.preventDefault()
    touched.current = true
    goTo(Math.min(2, Math.max(0, target)))
  }

  const { name, summary } = stages[stage]!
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
      <div className="grid gap-x-6 gap-y-3 md:grid-cols-12 md:items-start">
        <div className="min-h-[4.25rem] md:col-span-5">
          {current ? (
            <>
              <p className="font-semibold">
                {current.part}, {days[current.day]}: {current.quantity}
                {difference !== 0 &&
                  ` (${Math.abs(difference)} ${difference < 0 ? 'short' : 'extra'})`}
              </p>
              <p className="text-small text-(--fg-soft)">
                {current.sources
                  .map((source) => `${source.quantity} for the ${orderName(source.order)}`)
                  .join(', ')}
                .
              </p>
            </>
          ) : (
            <p className="font-semibold">{summary}</p>
          )}
        </div>
        <div className="planner-control order-first md:order-last md:col-span-7">
          <input
            ref={input}
            type="range"
            min={0}
            max={2}
            step="any"
            defaultValue={0}
            aria-label="Stage of the example"
            aria-valuetext={`${name}. ${summary}`}
            onKeyDown={onSliderKeyDown}
            onPointerDown={() => {
              touched.current = true
              t.stop()
            }}
            onInput={(event) => t.set(event.currentTarget.valueAsNumber)}
            onPointerUp={() => goTo(Math.round(t.get()))}
          />
          <div className="planner-track" aria-hidden="true">
            <div className="planner-handle" />
          </div>
          <div className="planner-stops" aria-hidden="true">
            {stages.map((item, index) => (
              <span key={item.name} data-active={index === stage}>
                {item.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={stageRef}
        className="planner-stage"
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
            {row >= products.length && <small>{plural(leadTimes[label as Part], 'day')}</small>}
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
                ...place(products.length + parts.indexOf(part), due - leadTimes[part]),
              } as CSSProperties
            }
          >
            <span data-text="name">{part}</span>
            <span data-text="quantity">{quantity}</span>
            <span data-text="each">{each} each</span>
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
              style={place(products.length + parts.indexOf(cell.part), cell.day) as CSSProperties}
              onClick={() => setSelected(key === selected ? null : key)}
              onKeyDown={(event) => onCellKeyDown(event, index)}
            >
              {cell.quantity}
            </button>
          )
        })}
      </div>

      <div className="planner-tools" inert={!isPlan}>
        {current ? (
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
          <p className="text-(--fg-soft)">Select a part to change it.</p>
        )}
        <button
          type="button"
          className="planner-publish"
          disabled={published}
          onClick={() => setPublished(true)}
        >
          {published ? 'Published' : 'Publish'}
        </button>
        <span role="status" className="sr-only">
          {published && `Plan published${changedCells ? ` with ${changedCells} changed` : ''}.`}
        </span>
      </div>

      <figcaption className="mt-4 text-small text-(--fg-soft)">
        The products and numbers are invented. The planning is real, and runs in your browser.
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
