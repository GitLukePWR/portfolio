import { describe, expect, it } from 'vitest'
import { leadTimes, orders, parts } from './data'
import { explode, schedule } from './planner'

/** Any longer and the first order would have to start before Monday. */
const longest = Math.min(...orders.map((order) => order.day))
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
    for (const cell of schedule(requirements, leadTimes)) {
      for (const source of cell.sources) {
        expect(source.due - cell.day).toBe(leadTimes[cell.part])
      }
    }
  })

  it('adds up parts that different orders need on the same day', () => {
    const cell = schedule(requirements, leadTimes).find(
      ({ part, day }) => part === 'Panel' && day === 2,
    )
    expect(cell?.quantity).toBe(75)
    expect(cell?.sources).toHaveLength(2)
  })

  it('never loses a part, whatever the lead times', () => {
    for (let days = 0; days <= longest; days++) {
      const planned = schedule(requirements, { Drawer: days, Panel: days, Leg: days })
      for (const part of parts) {
        const ofPart = (item: { part: string }) => item.part === part
        expect(total(planned.filter(ofPart))).toBe(total(requirements.filter(ofPart)))
      }
    }
  })

  it('refuses a lead time that starts before the week does', () => {
    const tooLong = { ...leadTimes, Panel: longest + 1 }
    expect(() => schedule(requirements, tooLong)).toThrow(/before Monday/)
  })
})
