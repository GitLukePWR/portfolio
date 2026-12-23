/**
 * The order lines shown in the hero.
 *
 * Every value here is invented. Nothing comes from a real company or system.
 * The mess is deliberate: four formats, one duplicate, one missing line.
 */
export const receivedRows: readonly string[] = [
  '0000004071 20270301 LINE_02 3200.000 EA',
  '4072 mon, line 1, 1.5k',
  '4073 | 02/03/27 | L3 | 2,500',
  '4071; 01.03.2027; 2; 3200',
  '0000004074 20270302 LINE_02 2400.000 EA',
  '4075 wed, line 1, 2k',
  '4076 | 03/03/27 |  | 1,800',
  '4077; 04.03.2027; 3; 2500',
]

/** Units each line can make in a day. Also invented. */
export const dailyRate: Readonly<Record<number, number>> = {
  1: 1000,
  2: 1600,
  3: 1250,
}

export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] as const
