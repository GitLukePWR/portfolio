/**
 * What the hero plans. Every product, quantity and lead time is invented.
 * Nothing here comes from a real company or system.
 */
export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] as const

export const products = ['Desk', 'Bench', 'Shelf'] as const
export const parts = ['Drawer', 'Panel', 'Leg', 'Bracket'] as const

export type Product = (typeof products)[number]
export type Part = (typeof parts)[number]

export interface Order {
  product: Product
  /** The day it has to be finished. 0 is Monday. */
  day: number
  quantity: number
}

export const orders: readonly Order[] = [
  { product: 'Desk', day: 3, quantity: 20 },
  { product: 'Shelf', day: 3, quantity: 10 },
  { product: 'Bench', day: 4, quantity: 30 },
  { product: 'Desk', day: 4, quantity: 15 },
]

/** How many of each part go into one product. */
export const recipes: Readonly<Record<Product, Partial<Record<Part, number>>>> = {
  Desk: { Drawer: 1, Panel: 1, Leg: 4 },
  Bench: { Panel: 2, Leg: 4 },
  Shelf: { Panel: 4, Bracket: 8 },
}

export type LeadTimes = Readonly<Record<Part, number>>

/** How many days before the order each part has to be made. */
export const defaultLeadTimes: LeadTimes = {
  Drawer: 3,
  Panel: 2,
  Leg: 1,
  Bracket: 1,
}
