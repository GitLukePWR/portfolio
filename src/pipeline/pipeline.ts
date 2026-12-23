/**
 * The three steps behind the hero graphic: parse, clean, report.
 *
 * The rows are invented (see rows.ts) but the work is real. The page runs this
 * code to decide where every token and bar goes, and pipeline.test.ts covers it.
 */
import { days } from './rows'

export type FieldName = 'day' | 'planned' | 'actual'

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
  /** 0 is Monday. */
  day: number
  planned: number
  /** Null when the source did not say. We never guess it. */
  actual: number | null
  /** Indexes of later rows that turned out to be the same record. */
  duplicates: number[]
}

export interface ReportedDay {
  row: number
  day: number
  planned: number
  actual: number
  /** Actual minus planned. Negative means the day fell short. */
  difference: number
}

export interface PipelineResult {
  received: ReceivedRow[]
  cleaned: CleanRecord[]
  reported: ReportedDay[]
  missing: CleanRecord[]
  counts: {
    received: number
    formats: number
    merged: number
    onPlan: number
    short: number
    missing: number
  }
}

/** One pattern per source. The `d` flag gives the position of each field. */
const formats: ReadonlyArray<{ name: string; pattern: RegExp }> = [
  {
    name: 'system export',
    pattern: /^(?<day>\d{8}) PLAN (?<planned>\d+\.\d{3}) ACT (?<actual>\d+\.\d{3})$/d,
  },
  {
    name: 'spreadsheet',
    pattern: /^(?<day>\d{2}\/\d{2}\/\d{2}) \| (?<planned>[\d,]+) \| (?<actual>[\d,]*)$/d,
  },
  {
    name: 'message',
    pattern: /^(?<day>[a-z]{3}), plan (?<planned>[\d.]+k?), did (?<actual>[\d.]+k?)$/d,
  },
  {
    name: 'list',
    pattern: /^(?<day>\d{2}\.\d{2}\.\d{4}); (?<planned>\d+); (?<actual>\d*)$/d,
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
        day: field('day'),
        planned: field('planned'),
        actual: field('actual'),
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
  if (!Number.isInteger(weekday)) {
    throw new Error(`"${raw}" is not a date`)
  }
  return weekday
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
      day: toWeekday(fields.day.text),
      planned: toQuantity(fields.planned.text),
      actual: fields.actual.text ? toQuantity(fields.actual.text) : null,
      duplicates: [],
    }

    const twin = records.find(
      (other) =>
        other.day === record.day &&
        other.planned === record.planned &&
        other.actual === record.actual,
    )

    if (twin) twin.duplicates.push(index)
    else records.push(record)
  }

  return records.sort((a, b) => a.day - b.day)
}

/** Compare each day with its plan. A day with no actual is listed, not scored. */
export function report(records: readonly CleanRecord[]): {
  reported: ReportedDay[]
  missing: CleanRecord[]
} {
  const reported: ReportedDay[] = []
  const missing: CleanRecord[] = []

  for (const record of records) {
    const { row, day, planned, actual } = record
    if (actual === null) missing.push(record)
    else reported.push({ row, day, planned, actual, difference: actual - planned })
  }

  return { reported, missing }
}

export function runPipeline(texts: readonly string[]): PipelineResult {
  const received = texts.map(parseRow)
  const cleaned = clean(received)
  const { reported, missing } = report(cleaned)
  const short = reported.filter((day) => day.difference < 0).length

  return {
    received,
    cleaned,
    reported,
    missing,
    counts: {
      received: received.length,
      formats: new Set(received.map((row) => row.format)).size,
      merged: received.length - cleaned.length,
      onPlan: reported.length - short,
      short,
      missing: missing.length,
    },
  }
}
