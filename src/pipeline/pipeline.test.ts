import { describe, expect, it } from 'vitest'
import { clean, parseRow, report, runPipeline } from './pipeline'
import { days, receivedRows } from './rows'

const result = runPipeline(receivedRows)

describe('parseRow', () => {
  it('finds each field and its position in the original text', () => {
    const row = parseRow('03/03/27 | 1,500 | 1,520', 0)
    expect(row.format).toBe('spreadsheet')
    for (const field of Object.values(row.fields)) {
      expect(row.text.slice(field.start, field.start + field.text.length)).toBe(field.text)
    }
  })

  it('refuses a row it does not recognise', () => {
    expect(() => parseRow('tue ???', 0)).toThrow(/known format/)
  })
})

describe('clean', () => {
  it('reads the same day and figures from every format', () => {
    const rows = [
      '20270302 PLAN 1400.000 ACT 1100.000',
      'tue, plan 1.4k, did 1.1k',
      '02/03/27 | 1,400 | 1,100',
      '02.03.2027; 1400; 1100',
    ].map(parseRow)
    const records = clean(rows)
    expect(records).toHaveLength(1)
    expect(records[0]).toMatchObject({ day: 1, planned: 1400, actual: 1100, duplicates: [1, 2, 3] })
  })

  it('merges a duplicate that arrived in a different format', () => {
    expect(result.cleaned.find((record) => record.day === 0)?.duplicates).toEqual([3])
  })

  it('keeps two rows for the same day that disagree', () => {
    const rows = ['01.03.2027; 100; 90', '01.03.2027; 100; 80'].map(parseRow)
    expect(clean(rows)).toHaveLength(2)
  })
})

describe('report', () => {
  it('works out the difference from plan', () => {
    const { reported } = report(clean([parseRow('01.03.2027; 100; 90', 0)]))
    expect(reported[0]?.difference).toBe(-10)
  })

  it('lists a day with no actual and does not guess one', () => {
    expect(result.missing.map((record) => days[record.day])).toEqual(['Sat'])
    expect(result.reported.some((day) => days[day.day] === 'Sat')).toBe(false)
  })

  it('does not mistake a zero for a missing figure', () => {
    expect(report(clean([parseRow('01.03.2027; 100; 0', 0)])).missing).toEqual([])
  })
})

describe('runPipeline', () => {
  it('accounts for every row it received', () => {
    const { counts } = result
    expect(counts.merged + counts.onPlan + counts.short + counts.missing).toBe(counts.received)
  })

  it('gives the hero one record for each day of the week', () => {
    expect(result.cleaned.map((record) => record.day)).toEqual(days.map((_, index) => index))
  })
})
