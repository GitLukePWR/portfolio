import type { SkillGroup, Zone } from './types'

export const skills = {
  heading: 'What I use, and what comes next.',
  intro:
    'Production planners split a schedule into zones: what’s fixed, what’s firming up and what’s still open. My skills divide the same way.',
}

export const zones: Record<Zone, { name: string; meaning: string }> = {
  practice: { name: 'In practice', meaning: 'I use it in real work.' },
  developing: { name: 'Developing', meaning: 'I’m building depth in it.' },
  horizon: { name: 'On the horizon', meaning: 'Where I’m heading.' },
}

/**
 * Move a skill to another list when its state changes. The chart redraws
 * itself. Leave out any list that is empty.
 */
export const skillGroups: SkillGroup[] = [
  {
    name: 'Business systems',
    practice: ['SAP', 'Manufacturing planning', 'Operational data'],
  },
  {
    name: 'Analytics and visualisation',
    practice: ['Reporting', 'Dashboards', 'Business insights'],
  },
  {
    name: 'Data and querying',
    practice: ['SQL', 'Data analysis', 'Working with structured data'],
    developing: ['Relational modelling', 'Advanced SQL'],
  },
  {
    name: 'Programming and automation',
    practice: ['Python', 'Workflow automation', 'Excel and macro workbooks'],
    developing: ['Scripting and integration'],
  },
  {
    name: 'Application development',
    practice: ['Internal tools', 'Azure DevOps', 'AI-assisted development'],
    developing: ['React', 'Software engineering practice'],
  },
  {
    name: 'Data engineering',
    practice: ['Internal data pipelines'],
    developing: ['Data modelling', 'Data quality'],
    horizon: ['Modern data platforms', 'Analytics engineering'],
  },
]
