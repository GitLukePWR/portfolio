import type { Principle, Problem } from './types'

export const experience = {
  heading: 'The problems I work on.',
  intro:
    'My work began in planning and now crosses several departments. The tools belong to the company, so there are no screenshots or internal details here. These are the kinds of problem behind them.',
}

/** Keep these general. No company names, numbers or internal details. */
export const problems: Problem[] = [
  {
    situation: 'The answer exists, but it’s spread across several systems.',
    response:
      'I build pipelines that bring operational data together, so people can work from one version of it.',
  },
  {
    situation: 'The same report gets rebuilt by hand, again and again.',
    response:
      'I automate the repeatable steps. The time goes back into reading the numbers instead of assembling them.',
  },
  {
    situation: 'The process lives in an old workbook full of macros.',
    response:
      'I keep it running while it’s needed, and build something easier to maintain where that makes sense.',
  },
  {
    situation: 'The people who need the information can’t get at it.',
    response:
      'I build dashboards and internal tools that put it in front of them, in a shape they can use.',
  },
  {
    situation: 'The process crosses departments, and breaks at the joins.',
    response:
      'I work with planning, technical, commercial and other teams to see the whole flow, then make the weak step simpler or more reliable.',
  },
]

export const thinking = {
  heading: 'How I think about a problem.',
  intro: 'Working habits, not a formal method. I expect them to change as I do.',
}

export const principles: Principle[] = [
  {
    title: 'Find the problem under the request.',
    note: 'The first ask is often a symptom. I’d rather spend longer on why than build the wrong thing quickly.',
    figure: 'beneath',
  },
  {
    title: 'Build it for whoever runs it next.',
    note: 'Clear names, plain structure, nothing only I understand. If nobody can maintain a quick fix, someone else ends up paying for it.',
    figure: 'orderly',
  },
  {
    title: 'Automate what earns it.',
    note: 'If a task repeats, stays stable and takes real time, automate it. If it’s about to change, leave it alone for now.',
    figure: 'repeat',
  },
  {
    title: 'Hold bad data. Don’t hide it.',
    note: 'A gap should be visible, with a reason attached. Quiet guesses are how a report loses people’s trust.',
    figure: 'held',
  },
  {
    title: 'Treat version one as a draft.',
    note: 'Put it in front of the people who’ll use it, see where it breaks, and fix that. Then go round again.',
    figure: 'closer',
  },
  {
    title: 'Look at the whole line.',
    note: 'Speeding up one step only helps if that step was holding the others back.',
    figure: 'constraint',
  },
]
