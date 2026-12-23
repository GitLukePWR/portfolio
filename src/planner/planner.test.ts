import { describe, expect, it } from 'vitest'
import { defaultLeadTimes, orders, parts } from './data'
import { cellKey, explode, longestLeadTime, schedule } from './planner'

const requirements = explode(orders)
const total = (items: { quantity: number }[]) => items.reduce((sum, item) => sum + item.quantity, 0)

describe('explode', () => {
  it('multiplies each order by its recipe', () => {
    const desk = explode([{ product: 'Desk', day: 3, quantity: 20 }])
    expect(desk.map(({ part, quantity }) => [part, quantity])).toEqual([
      ['Drawer', 20],
      ['Panel', 20],
      ['Leg', 80],
    ])
  })
})

describe('schedule', () => {
  it('starts each part its lead time before the order is due', () => {
    for (const cell of schedule(requirements, defaultLeadTimes)) {
      for (const source of cell.sources) {
        expect(source.due - cell.day).toBe(defaultLeadTimes[cell.part])
      }
    }
  })

  it('adds up parts that different orders need on the same day', () => {
    const cell = schedule(requirements, defaultLeadTimes).find(
      ({ part, day }) => part === 'Panel' && day === 1,
    )
    expect(cell?.required).toBe(60)
    expect(cell?.sources).toHaveLength(2)
  })

  it('never loses a part, whatever the lead times', () => {
    for (let days = 0; days <= longestLeadTime(orders); days++) {
      const leadTimes = { Drawer: days, Panel: days, Leg: days, Bracket: days }
      const planned = schedule(requirements, leadTimes)
      for (const part of parts) {
        const ofPart = (item: { part: string }) => item.part === part
        expect(total(planned.filter(ofPart))).toBe(total(requirements.filter(ofPart)))
      }
    }
  })

  it('keeps what was needed when a quantity is changed, including to zero', () => {
    const planned = schedule(requirements, defaultLeadTimes, {
      [cellKey('Panel', 1)]: 0,
    })
    const cell = planned.find(({ part, day }) => part === 'Panel' && day === 1)
    expect(cell).toMatchObject({ required: 60, quantity: 0 })
  })

  it('refuses a lead time that starts before the week does', () => {
    const tooLong = { ...defaultLeadTimes, Panel: longestLeadTime(orders) + 1 }
    expect(() => schedule(requirements, tooLong)).toThrow(/before Monday/)
  })
})
