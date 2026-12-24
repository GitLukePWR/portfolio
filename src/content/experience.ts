import type { Principle, Problem } from './types'

export const experience = {
  heading: 'The problems I work on.',
  intro:
    'The tools I build belong to the company, so I can’t show them here. These are the kinds of problem they solve.',
}

/** Keep these general. No company names, numbers or internal details. */
export const problems: Problem[] = [
  {
    situation: 'The data is spread across different systems.',
    response: 'I build pipelines that bring it together in one place.',
  },
  {
    situation: 'Someone rebuilds the same report by hand every time.',
    response: 'I automate it, so they can spend their time using the report instead of making it.',
  },
  {
    situation: 'Everything depends on an old Excel workbook full of macros.',
    response: 'I keep it running, then build something easier to look after.',
  },
  {
    situation: 'People can’t get to the information they need.',
    response: 'I build dashboards and tools that put it in front of them.',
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
