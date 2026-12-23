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
  heading: 'What I’m like to work with.',
  intro: 'I take the whole problem apart to understand it, then fix it a piece at a time.',
}

export const principles: Principle[] = [
  {
    title: 'What’s it worth?',
    note: 'Everything I build should pay its way. If I can’t say what it would save, or what it would stop going wrong, I’m not ready to start. If I can, I know what to check once it’s in use.',
    figure: 'return',
  },
  {
    title: '“Can we have another report?”',
    note: 'Maybe. First I want to know what decision it’s for, and which parts of the problem are fact and which are habit. If one number would settle it, that’s what I’ll build.',
    figure: 'base',
  },
  {
    title: 'Tell me where I’m wrong.',
    note: 'I’ll have a view, and I’ll say what it’s based on. But the people doing the job know things the data doesn’t show, and I want to hear them while it’s still cheap to change course.',
    figure: 'opening',
  },
  {
    title: 'The first version is small.',
    note: 'The people using it will show me what to improve next, and it gets better a bit at a time from there. If a change is easy to undo, I’d sooner try it than book a meeting about it. If it isn’t, I slow down.',
    figure: 'closer',
  },
  {
    title: 'Broken things bother me.',
    note: 'If something I look after stops working, getting people moving again comes first. Then I find the cause and fix what’s in my control, so it’s less likely to happen again.',
    figure: 'repair',
  },
]
