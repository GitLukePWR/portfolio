/**
 * The figures shown in the hero: planned against actual, one row per day.
 *
 * Every value here is invented. Nothing comes from a real company or system.
 * The mess is deliberate: four formats, one duplicate, one missing figure.
 */
export const receivedRows: readonly string[] = [
  '20270301 PLAN 1200.000 ACT 1260.000',
  'tue, plan 1.4k, did 1.1k',
  '03/03/27 | 1,500 | 1,520',
  '01.03.2027; 1200; 1260',
  '20270304 PLAN 1600.000 ACT 1650.000',
  'fri, plan 1.5k, did 1.3k',
  '06/03/27 | 1,000 | ',
  '07.03.2027; 900; 940',
]

export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const
