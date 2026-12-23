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
  heading: 'How I work.',
  intro: 'One question decides what’s worth doing. Five rules shape how I do it.',
}

export const principles: Principle[] = [
  {
    title: 'Business value first.',
    cue: 'What’s the return?',
    note: 'I want a clear return on everything I work on, whether that’s time saved, fewer mistakes or a better decision. If I can’t say what it is, I’m not ready to build.',
    figure: 'return',
  },
  {
    title: 'First principles.',
    cue: 'What is actually true here?',
    note: 'Break the problem down to what’s known. Question the rest, including “we’ve always done it this way”. Then build the simplest thing that solves it.',
    figure: 'base',
  },
  {
    title: 'Bias for action.',
    cue: 'Is this a two-way door?',
    note: 'If a decision is easy to undo, make it now and learn from what happens. Save the long discussions for the ones you can’t take back.',
    figure: 'door',
  },
  {
    title: 'Strong opinions, loosely held.',
    cue: 'What would change my mind?',
    note: 'Take a clear view and say what it’s based on. Then go looking for what would prove it wrong, starting with the people who do the job.',
    figure: 'opening',
  },
  {
    title: 'Kaizen.',
    cue: '1% better today.',
    note: 'Continuous improvement, in small steps. Before rebuilding a whole process, find the one change that gets most of the gain.',
    figure: 'closer',
  },
  {
    title: 'Stoicism.',
    cue: 'Is this in my control?',
    note: 'Plans change and systems break. Put the effort into the part I can affect, and let go of the rest.',
    figure: 'steady',
  },
]
