/**
 * The planning behind the hero: break orders into parts, then schedule each
 * part back from its order by its lead time.
 *
 * This is ordinary textbook planning on invented data (see data.ts), but it
 * does run. planner.test.ts covers it.
 */
import { parts, recipes as defaultRecipes, type LeadTimes, type Order, type Part } from './data'

export interface Requirement {
  /** Index of the order that needs it. */
  order: number
  part: Part
  /** How many go into one product. */
  each: number
  quantity: number
  /** The day the finished order is due. */
  due: number
}

export interface PlannedPart {
  part: Part
  day: number
  /** What the orders need. */
  required: number
  /** What will be made. The same, unless someone has changed it. */
  quantity: number
  sources: Requirement[]
}

/** Changed quantities, by part and day. */
export type Overrides = Readonly<Record<string, number>>

export const cellKey = (part: Part, day: number) => `${part}-${day}`

export function explode(orders: readonly Order[], recipes = defaultRecipes): Requirement[] {
  return orders.flatMap(({ product, day, quantity }, order) =>
    parts.flatMap((part) => {
      const each = recipes[product][part]
      return each ? [{ order, part, each, quantity: quantity * each, due: day }] : []
    }),
  )
}

/** Parts needed on the same day are made together, whichever order they are for. */
export function schedule(
  requirements: readonly Requirement[],
  leadTimes: LeadTimes,
  overrides: Overrides = {},
): PlannedPart[] {
  const cells = new Map<string, PlannedPart>()

  for (const requirement of requirements) {
    const { part, due, quantity } = requirement
    const day = due - leadTimes[part]
    if (day < 0) throw new Error(`${part} would have to start before Monday`)

    const key = cellKey(part, day)
    const cell = cells.get(key) ?? {
      part,
      day,
      required: 0,
      quantity: 0,
      sources: [],
    }
    cell.required += quantity
    cell.quantity = overrides[key] ?? cell.required
    cell.sources.push(requirement)
    cells.set(key, cell)
  }

  return [...cells.values()].sort(
    (a, b) => parts.indexOf(a.part) - parts.indexOf(b.part) || a.day - b.day,
  )
}

/** The longest lead time that still lets every order start this week. */
export const longestLeadTime = (orders: readonly Order[]) =>
  Math.min(...orders.map((order) => order.day))
