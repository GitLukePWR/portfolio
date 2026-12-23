import type { DirectionStage } from './types'

export const direction = {
  heading: 'Where this is going.',
  intro:
    'Towards data engineering and analytics engineering, while staying close to the business that uses the data.',
  /** Set to false to remove the section and its navigation link. */
  show: true,
}

/**
 * Two stages work best. When Level 5 starts, move it to the first position,
 * set its zone to 'practice' and update `when` and `detail`.
 */
export const stages: DirectionStage[] = [
  {
    zone: 'practice',
    when: 'Now',
    title: 'Level 3 Data and Business Insights',
    detail: 'Apprenticeship, in progress',
    focus: [
      'Stronger SQL and data foundations',
      'Python and automation',
      'Data modelling and transformation',
    ],
  },
  {
    zone: 'developing',
    when: 'Next',
    title: 'Level 5 Data Engineering',
    detail: 'Apprenticeship, expected early 2027',
    focus: [
      'Data engineering concepts and architecture',
      'Designing more reliable data pipelines',
      'Modern data platforms and engineering practice',
    ],
  },
]
