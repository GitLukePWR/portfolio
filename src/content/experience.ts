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
  heading: 'My approach.',
  intro: 'One question decides what’s worth doing. Five rules shape how I do it.',
}

export const principles: Principle[] = [
  {
    title: 'Business value first.',
    cue: 'What’s the return?',
    note: 'Pipelines, dashboards and automation are just tools. I build them to save time, cut mistakes and help people make better decisions. If the ROI isn’t clear, I look for where my time would add more.',
    figure: 'scales',
  },
  {
    title: 'First principles.',
    cue: 'What is actually true here?',
    note: 'Before I change anything, I break the problem down to what’s true and drop the assumptions. Then I keep the solution as simple as I can.',
    figure: 'checklist',
  },
  {
    title: 'Bias for action.',
    cue: 'Is this a two-way door?',
    note: 'If I can undo it, I’ll try it and learn from what happens. If I can’t, I take more time over it.',
    figure: 'door',
  },
  {
    title: 'Strong opinions, loosely held.',
    cue: 'What would change my mind?',
    note: 'I’ll say what I think and why, but I’m happy to have my mind changed. I enjoy learning new ways of doing things, especially from the people doing the job.',
    figure: 'conversation',
  },
  {
    title: 'Kaizen.',
    cue: '1% better today.',
    note: 'First principles gets me to the right fix. Kaizen is what happens next. Once it works, I keep improving it in small steps.',
    figure: 'steps',
  },
  {
    title: 'Stoicism.',
    cue: 'Is this in my control?',
    note: 'When something breaks, I don’t waste time on blame. I find out why it broke, fix the part I can control and learn from it.',
    figure: 'cause',
  },
]
