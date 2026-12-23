import { describe, expect, it } from 'vitest'
import { clean, parseRow, plan, runPipeline } from './pipeline'
import { days, receivedRows } from './rows'

const result = runPipeline(receivedRows)

describe('parseRow', () => {
  it('finds each field and its position in the original text', () => {
    const row = parseRow('4073 | 02/03/27 | L3 | 2,500', 0)
    expect(row.format).toBe('spreadsheet')
    for (const field of Object.values(row.fields)) {
      expect(row.text.slice(field.start, field.start + field.text.length)).toBe(field.text)
    }
  })

  it('refuses a row it does not recognise', () => {
    expect(() => parseRow('4073 ???', 0)).toThrow(/known format/)
  })
})

describe('clean', () => {
  it('reads the same day from every format', () => {
    const rows = [
      '0000000001 20270302 LINE_01 100.000 EA',
      '2 tue, line 1, 100',
      '3 | 02/03/27 | L1 | 100',
      '4; 02.03.2027; 1; 100',
    ].map(parseRow)
    expect(clean(rows).map((record) => days[record.day])).toEqual(['Tue', 'Tue', 'Tue', 'Tue'])
  })

  it('merges a duplicate that arrived in a different format', () => {
    const record = result.cleaned.find((item) => item.order === '4071')
    expect(record?.duplicates).toEqual([3])
  })

  it('keeps two rows that share an order number but disagree', () => {
    const rows = ['1; 01.03.2027; 1; 100', '1; 01.03.2027; 1; 200'].map(parseRow)
    expect(clean(rows)).toHaveLength(2)
  })
})

describe('plan', () => {
  it('holds a record with no line and does not guess one', () => {
    expect(result.held.map((record) => record.order)).toEqual(['4076'])
    expect(result.planned.some((run) => run.order === '4076')).toBe(false)
  })

  it('never overlaps two runs on a line', () => {
    for (const run of result.planned) {
      const clashes = result.planned.filter(
        (other) =>
          other !== run &&
          other.line === run.line &&
          other.start < run.start + run.length &&
          run.start < other.start + other.length,
      )
      expect(clashes).toEqual([])
    }
  })

  it('makes a run wait when its line is busy', () => {
    const { planned } = plan(
      clean(['1; 01.03.2027; 1; 2000', '2; 02.03.2027; 1; 1000'].map(parseRow)),
      { 1: 1000 },
    )
    expect(planned[1]?.start).toBe(2)
  })
})

describe('runPipeline', () => {
  it('accounts for every row it received', () => {
    const { counts } = result
    expect(counts.merged + counts.planned + counts.held).toBe(counts.received)
  })

  it('keeps every run inside the week the hero draws', () => {
    for (const run of result.planned) {
      expect(run.start + run.length).toBeLessThanOrEqual(days.length)
    }
  })
})
