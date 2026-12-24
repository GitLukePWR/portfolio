import type { SkillGroup, Zone } from './types'

export const skills = {
  heading: 'What I use, and what comes next.',
  intro:
    'Planners split a schedule into what’s fixed, what’s firming up and what’s still open. I’ve split my skills the same way.',
}

export const zones: Record<Zone, { name: string; meaning: string }> = {
  practice: { name: 'In practice', meaning: 'I use it in real work.' },
  developing: { name: 'Developing', meaning: 'I’m learning it as I go.' },
  horizon: { name: 'On the horizon', meaning: 'Where I’m heading.' },
}

/**
 * Move a skill to another list when its state changes. The chart redraws
 * itself. Leave out any list that is empty.
 */
export const skillGroups: SkillGroup[] = [
  {
    name: 'Building with AI',
    practice: ['Data pipelines', 'Internal tools', 'Workflow automation'],
  },
  {
    name: 'Reporting',
    practice: ['Dashboards', 'Reports', 'Excel and macros'],
  },
  {
    name: 'Planning and systems',
    practice: ['Production planning', 'SAP', 'Azure DevOps'],
  },
  {
    name: 'Code and data',
    developing: ['SQL', 'Python', 'React'],
    horizon: ['Data modelling', 'Modern data platforms'],
  },
]
