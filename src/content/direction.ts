import type { DirectionStage } from './types'

export const direction = {
  heading: 'Where this is going.',
  intro:
    'I can already build things that work. Now I want to understand more of what’s underneath, and move into data engineering. I’m teaching myself SQL and Python alongside the apprenticeship.',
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
      'Collecting and cleaning data',
      'Analysing it and checking the results',
      'Presenting it so people can use it',
    ],
  },
  {
    zone: 'developing',
    when: 'Next',
    title: 'Level 5 Data Engineering',
    detail: 'Apprenticeship, expected early 2027',
    focus: [
      'How data platforms are designed',
      'Building pipelines that don’t break',
      'Relying less on AI for the code',
    ],
  },
]
