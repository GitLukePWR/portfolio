import type { Part, Product } from '../planner/data'

/**
 * Line drawings of the finished products, one box for each part, so they can
 * come apart. Units are arbitrary. Depth runs up and to the right.
 */
export interface Piece {
  part: Part
  /** Top left of the front face, in the finished product. */
  x: number
  y: number
  width: number
  height: number
  depth: number
  /** How far it moves as the product comes apart, before it joins its own kind. */
  apart: readonly [x: number, y: number]
  /** Where it sits among its own kind, measured from the middle. */
  among: readonly [x: number, y: number]
}

/** How far one unit of depth moves a point across and up. */
export const slant = { x: 0.5, y: 0.36 }

const leg = (
  x: number,
  y: number,
  height: number,
  apart: Piece['apart'],
  place: number,
): Piece => ({
  part: 'Leg',
  x,
  y,
  width: 5,
  height,
  depth: 5,
  apart,
  among: [(place - 1.5) * 14, 0],
})

/** In the order they are painted, from the back to the front. */
export const furniture: Readonly<Record<Product, readonly Piece[]>> = {
  Desk: [
    leg(17, 9, 45, [-3, 8], 0),
    leg(108, 9, 45, [5, 8], 3),
    {
      part: 'Drawer',
      x: 54,
      y: 21,
      width: 36,
      height: 14,
      depth: 28,
      apart: [-8, 7],
      among: [0, 0],
    },
    leg(1, 21, 45, [-5, 9], 1),
    leg(93, 21, 45, [3, 9], 2),
    {
      part: 'Panel',
      x: 0,
      y: 16,
      width: 100,
      height: 5,
      depth: 40,
      apart: [0, -11],
      among: [0, 0],
    },
  ],
  Bench: [
    leg(16, 32, 23, [-3, 8], 0),
    leg(107, 32, 23, [5, 8], 3),
    {
      part: 'Panel',
      x: 17,
      y: 6,
      width: 100,
      height: 19,
      depth: 3,
      apart: [3, -7],
      among: [0, -15],
    },
    leg(1, 42, 24, [-5, 9], 1),
    leg(93, 42, 24, [3, 9], 2),
    {
      part: 'Panel',
      x: 0,
      y: 37,
      width: 100,
      height: 5,
      depth: 34,
      apart: [0, -2],
      among: [0, 15],
    },
  ],
}
