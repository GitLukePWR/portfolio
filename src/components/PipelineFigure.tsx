import { animate, useMotionValue, useMotionValueEvent, useReducedMotion } from 'motion/react'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react'
import { runPipeline, type FieldName } from '../pipeline/pipeline'
import { days, receivedRows } from '../pipeline/rows'
import { countWord, sentenceCase } from '../lib/words'
import './pipeline-figure.css'

const { received, cleaned, reported, missing, counts } = runPipeline(receivedRows)

const fieldNames: FieldName[] = ['day', 'planned', 'actual']
const columnLabels = {
  day: 'Day',
  planned: 'Planned',
  actual: 'Actual',
  difference: 'Difference',
  note: 'Note',
}

/** The tallest value fills the chart. Gridlines sit every 500. */
const top = Math.max(...cleaned.flatMap(({ planned, actual }) => [planned, actual ?? 0]))
const gridlines = [500, 1000, 1500].filter((value) => value < top)

/** How far along the line each raw row sits, 0 to 1. Only affects how it looks. */
const indents = [0.02, 0.6, 0.27, 0.78, 0.4, 0, 0.88, 0.5]

const plural = (count: number, noun: string) => `${countWord(count)} ${noun}${count === 1 ? '' : 's'}`

const stages = [
  {
    name: 'Received',
    summary: `${sentenceCase(plural(counts.received, 'row'))} arrive in ${plural(counts.formats, 'format')}.`,
  },
  {
    name: 'Cleaned',
    summary: `${sentenceCase(plural(counts.merged, 'duplicate'))} merged. ${sentenceCase(plural(counts.missing, 'day'))} flagged, because it has no actual figure.`,
  },
  {
    name: 'Reported',
    summary: `${sentenceCase(plural(counts.onPlan, 'day'))} hit the plan. ${sentenceCase(countWord(counts.short))} fell short. ${sentenceCase(countWord(counts.missing))} still needs a figure.`,
  },
]

/** Rows in the order their bars appear, for moving between them by keyboard. */
const traceable = cleaned.map((record) => record.row)

const figureFormat = new Intl.NumberFormat('en-GB')
const differenceFormat = new Intl.NumberFormat('en-GB', { signDisplay: 'always' })

/** Everything the CSS needs to place one received row at each stage. */
const rows = received.map((row) => {
  const position = cleaned.findIndex(
    (record) => record.row === row.index || record.duplicates.includes(row.index),
  )
  const record = cleaned[position]!
  const day = reported.find((item) => item.row === row.index)
  const isMissing = missing.some((item) => item.row === row.index)
  const state = day ? (day.difference < 0 ? 'short' : 'met') : isMissing ? 'missing' : 'duplicate'
  const name = days[record.day]!
  const planned = figureFormat.format(record.planned)
  const actual = record.actual === null ? '–' : figureFormat.format(record.actual)

  // Blank out the fields, so only the punctuation between them is left.
  const separators = [...row.text]
  for (const { start, text } of Object.values(row.fields)) {
    separators.fill(' ', start, start + text.length)
  }

  return {
    index: row.index,
    state,
    title: isMissing ? `${name}, no actual given` : `${name}, ${actual} against ${planned} planned`,
    sources: [record.row, ...record.duplicates].map((source) => received[source]!.text),
    separators: separators.join(''),
    fields: row.fields,
    clean: { day: name, planned, actual },
    difference: day ? differenceFormat.format(day.difference).replace('-', '−') : null,
    note: isMissing ? 'No actual' : record.duplicates.length > 0 && day ? 'Sent twice' : null,
    style: {
      '--i': row.index,
      '--k': position,
      '--len': row.text.length,
      '--indent': indents[row.index % indents.length],
      '--day': record.day,
      '--planned': record.planned / top,
      '--value': (record.actual ?? record.planned) / top,
    } as CSSProperties,
  }
})

export function PipelineFigure() {
  const figure = useRef<HTMLElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const touched = useRef(false)
  const reducedMotion = useReducedMotion()
  const [stage, setStage] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [tabStop, setTabStop] = useState(traceable[0])
  const t = useMotionValue(0)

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

  // Play once on arrival. Stop for good as soon as someone takes the handle.
  useEffect(() => {
    if (reducedMotion) {
      t.set(2)
      return
    }
    const timers = [
      setTimeout(() => !touched.current && goTo(1), 900),
      setTimeout(() => !touched.current && goTo(2), 3300),
    ]
    return () => timers.forEach(clearTimeout)
  }, [goTo, reducedMotion, t])

  /** One tab stop for the whole chart. Arrow keys move between days. */
  const onBarKeyDown = (event: KeyboardEvent<HTMLButtonElement>, row: number) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = traceable[traceable.indexOf(row) + step]
    figure.current?.querySelector<HTMLElement>(`[data-bar="${next}"]`)?.focus()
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

  const current = stages[stage]!
  const isReport = stage === stages.length - 1
  const traced = isReport ? rows.find((row) => row.index === selected) : undefined

  return (
    <figure ref={figure} className="pipeline">
      <div className="grid gap-x-6 gap-y-3 md:grid-cols-12 md:items-start">
        <div className="min-h-[4.25rem] md:col-span-5">
          {traced ? (
            <>
              <p className="font-semibold">{traced.title}. Arrived as</p>
              {traced.sources.map((source) => (
                <p key={source} className="font-mono text-[0.8125rem] leading-5 whitespace-pre">
                  {source}
                </p>
              ))}
            </>
          ) : (
            <p className="font-semibold">{current.summary}</p>
          )}
        </div>
        <div className="pipeline-control order-first md:order-last md:col-span-7">
          <input
            ref={input}
            type="range"
            min={0}
            max={2}
            step="any"
            defaultValue={0}
            aria-label="Stage of the example"
            aria-valuetext={`${current.name}. ${current.summary}`}
            onKeyDown={onSliderKeyDown}
            onPointerDown={() => {
              touched.current = true
              t.stop()
            }}
            onInput={(event) => t.set(event.currentTarget.valueAsNumber)}
            onPointerUp={() => goTo(Math.round(t.get()))}
          />
          <div className="pipeline-track" aria-hidden="true">
            <div className="pipeline-handle" />
          </div>
          <div className="pipeline-stops" aria-hidden="true">
            {stages.map((item, index) => (
              <span key={item.name} data-active={index === stage}>
                {item.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        className="pipeline-stage"
        role="group"
        aria-label="Planned against actual, by day"
        data-tracing={traced ? '' : undefined}
      >
        {/* Table furniture, for the cleaned stage. */}
        {Object.entries(columnLabels).map(([key, label]) => (
          <span
            key={key}
            className="pipeline-label"
            data-for="clean"
            aria-hidden="true"
            style={{ transform: `translateX(var(--col-${key}))` }}
          >
            {label}
          </span>
        ))}
        {cleaned.map((record, index) => (
          <span
            key={record.row}
            className="pipeline-rule"
            data-for="clean"
            style={{ top: `calc(${index + 1} * var(--h))` }}
          />
        ))}

        {/* Chart furniture, for the reported stage. */}
        <div className="pipeline-key" aria-hidden="true">
          <span data-mark="planned">Planned</span>
          <span data-mark="met">On plan</span>
          <span data-mark="short">Below plan</span>
        </div>
        {[0, ...gridlines].map((value) => (
          <span
            key={value}
            className="pipeline-rule"
            data-for="report"
            data-grid={value > 0 ? '' : undefined}
            aria-hidden="true"
            style={{ top: `calc(var(--base) - ${value / top} * var(--rise))` }}
          >
            {value > 0 && <span>{figureFormat.format(value)}</span>}
          </span>
        ))}

        {/* The records themselves. */}
        {rows.map((row) => (
          <div
            key={row.index}
            className="pipeline-row"
            data-state={row.state}
            data-traced={traced === row ? '' : undefined}
            style={row.style}
          >
            {row.state !== 'duplicate' && (
              <button
                type="button"
                className="pipeline-bar"
                data-bar={row.index}
                disabled={!isReport}
                tabIndex={row.index === tabStop ? 0 : -1}
                aria-label={`${row.title}. Arrived as ${row.sources.join(' and ')}`}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') setSelected(row.index)
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === 'mouse') setSelected(null)
                }}
                onClick={() => setSelected(row.index)}
                onFocus={() => {
                  setTabStop(row.index)
                  setSelected(row.index)
                }}
                onBlur={() => setSelected(null)}
                onKeyDown={(event) => onBarKeyDown(event, row.index)}
              />
            )}
            {(row.state === 'met' || row.state === 'short') && (
              <span className="pipeline-target" aria-hidden="true" />
            )}
            <div className="pipeline-separators" aria-hidden="true">
              {row.separators}
            </div>
            {fieldNames.map((name) => (
              <div
                key={name}
                className="pipeline-token"
                aria-hidden="true"
                data-field={name}
                style={{ '--ch': row.fields[name].start } as CSSProperties}
              >
                <span data-form="raw">{row.fields[name].text}</span>
                <span data-form="clean">{row.clean[name]}</span>
              </div>
            ))}
            {row.difference && (
              <div className="pipeline-token" data-field="difference" aria-hidden="true">
                <span data-form="clean">{row.difference}</span>
              </div>
            )}
            {row.note && (
              <div className="pipeline-token" data-field="note" aria-hidden="true">
                <span data-form="clean">{row.note}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <figcaption className="mt-4 text-small text-(--fg-soft)">
        The figures are invented. The parsing, cleaning and reporting are real, and run in your
        browser. Select a day to see how it arrived.
      </figcaption>
    </figure>
  )
}
