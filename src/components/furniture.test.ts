import { describe, expect, it } from 'vitest'
import { parts, products, recipes } from '../planner/data'
import { furniture } from './furniture'

describe('furniture', () => {
  it.each(products)('draws every part that goes into a %s', (product) => {
    for (const part of parts) {
      const drawn = furniture[product].filter((piece) => piece.part === part)
      expect(drawn).toHaveLength(recipes[product][part] ?? 0)
    }
  })
})
