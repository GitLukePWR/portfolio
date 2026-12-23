/**
 * The three steps behind the hero graphic: parse, clean, plan.
 *
 * The rows are invented (see rows.ts) but the work is real. The page runs this
 * code to decide where every token and bar goes, and pipeline.test.ts covers it.
 */
import { dailyRate as defaultRates, days } from './rows'

export type FieldName = 'order' | 'day' | 'line' | 'quantity'

/** A field as it was written, and where it sat in the original text. */
export interface RawField {
  text: string
  start: number
}

export interface ReceivedRow {
  index: number
  text: string
  format: string
  fields: Record<FieldName, RawField>
}

export interface CleanRecord {
  /** Index of the received row this record was read from. */
  row: number
  order: string
  /** 0 is Monday. */
  day: number
  /** Null when the source did not say. We never guess it. */
  line: number | null
  quantity: number
  /** Indexes of later rows that turned out to be the same record. */
  duplicates: number[]
}

export interface PlannedRun {
  row: number
  order: string
  line: number
  quantity: number
  /** Position on the week, in days. 1.5 means halfway through Tuesday. */
  start: number
  length: number
}

export interface PipelineResult {
  received: ReceivedRow[]
  cleaned: CleanRecord[]
  planned: PlannedRun[]
  held: CleanRecord[]
  counts: {
    received: number
    formats: number
    cleaned: number
    merged: number
    planned: number
    held: number
    lines: number
  }
}

/** One pattern per source. The `d` flag gives the position of each field. */
const formats: ReadonlyArray<{ name: string; pattern: RegExp }> = [
  {
    name: 'system export',
    pattern: /^(?<order>\d{10}) (?<day>\d{8}) (?<line>LINE_\d{2}) (?<quantity>\d+\.\d{3}) EA$/d,
  },
  {
    name: 'spreadsheet',
    pattern: /^(?<order>\d+) \| (?<day>\d{2}\/\d{2}\/\d{2}) \| (?<line>L\d|) \| (?<quantity>[\d,]+)$/d,
  },
  {
    name: 'message',
    pattern: /^(?<order>\d+) (?<day>[a-z]{3}), (?<line>line \d), (?<quantity>[\d.]+k?)$/d,
  },
  {
    name: 'list',
    pattern: /^(?<order>\d+); (?<day>\d{2}\.\d{2}\.\d{4}); (?<line>\d?); (?<quantity>\d+)$/d,
  },
]

export function parseRow(text: string, index: number): ReceivedRow {
  for (const { name, pattern } of formats) {
    const match = pattern.exec(text)
    if (!match?.groups || !match.indices?.groups) continue

    const { groups } = match
    const positions = match.indices.groups
    const field = (key: FieldName): RawField => ({
      text: groups[key] ?? '',
      start: positions[key]?.[0] ?? 0,
    })

    return {
      index,
      text,
      format: name,
      fields: {
        order: field('order'),
        day: field('day'),
        line: field('line'),
        quantity: field('quantity'),
      },
    }
  }
  throw new Error(`Row ${index} does not match a known format: "${text}"`)
}

function toWeekday(raw: string): number {
  const named = days.findIndex((day) => day.toLowerCase() === raw)
  if (named >= 0) return named

  let year: number, month: number, date: number
  if (/^\d{8}$/.test(raw)) {
    year = Number(raw.slice(0, 4))
    month = Number(raw.slice(4, 6))
    date = Number(raw.slice(6, 8))
  } else {
    // UK order: day, month, year.
    ;[date, month, year] = raw.split(/[./]/).map(Number) as [number, number, number]
    if (year < 100) year += 2000
  }

  // getUTCDay counts from Sunday. Shift it so Monday is 0.
  const weekday = (new Date(Date.UTC(year, month - 1, date)).getUTCDay() + 6) % 7
  if (!Number.isInteger(weekday) || weekday >= days.length) {
    throw new Error(`"${raw}" is not a working day`)
  }
  return weekday
}

function toLine(raw: string): number | null {
  const digits = raw.match(/\d+/)
  return digits ? Number(digits[0]) : null
}

function toQuantity(raw: string): number {
  const value = Number.parseFloat(raw.replaceAll(',', ''))
  return Math.round(raw.endsWith('k') ? value * 1000 : value)
}

/** Normalise every field first. Only then can two formats be compared. */
export function clean(rows: readonly ReceivedRow[]): CleanRecord[] {
  const records: CleanRecord[] = []

  for (const { index, fields } of rows) {
    const record: CleanRecord = {
      row: index,
      order: String(Number(fields.order.text)),
      day: toWeekday(fields.day.text),
      line: toLine(fields.line.text),
      quantity: toQuantity(fields.quantity.text),
      duplicates: [],
    }

    const twin = records.find(
      (other) =>
        other.order === record.order &&
        other.day === record.day &&
        other.line === record.line &&
        other.quantity === record.quantity,
    )

    if (twin) twin.duplicates.push(index)
    else records.push(record)
  }

  return records
}

/** Put runs on their line in day order. A run waits if its line is busy. */
export function plan(
  records: readonly CleanRecord[],
  rates: Readonly<Record<number, number>> = defaultRates,
): { planned: PlannedRun[]; held: CleanRecord[] } {
  const planned: PlannedRun[] = []
  const held: CleanRecord[] = []
  const lineFreeAt = new Map<number, number>()

  const inOrder = [...records].sort((a, b) => a.day - b.day || a.order.localeCompare(b.order))

  for (const record of inOrder) {
    const rate = record.line === null ? undefined : rates[record.line]
    if (record.line === null || rate === undefined) {
      held.push(record)
      continue
    }

    const start = Math.max(record.day, lineFreeAt.get(record.line) ?? 0)
    const length = record.quantity / rate
    lineFreeAt.set(record.line, start + length)
    planned.push({
      row: record.row,
      order: record.order,
      line: record.line,
      quantity: record.quantity,
      start,
      length,
    })
  }

  return { planned, held }
}

export function runPipeline(texts: readonly string[]): PipelineResult {
  const received = texts.map(parseRow)
  const cleaned = clean(received)
  const { planned, held } = plan(cleaned)

  return {
    received,
    cleaned,
    planned,
    held,
    counts: {
      received: received.length,
      formats: new Set(received.map((row) => row.format)).size,
      cleaned: cleaned.length,
      merged: received.length - cleaned.length,
      planned: planned.length,
      held: held.length,
      lines: new Set(planned.map((run) => run.line)).size,
    },
  }
}
