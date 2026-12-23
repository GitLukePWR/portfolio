import type { Project } from './types'

/**
 * Public projects, newest first. See the README for a full example.
 *
 * While this list is empty the page shows a short, honest note near the end.
 * Add one project and the section moves up the page and joins the navigation.
 */
export const projects: Project[] = []

export const work = {
  heading: 'Public projects',
  empty: {
    lead: 'None yet, and no placeholders pretending otherwise.',
    body: 'What I build at work stays at work. Independent projects will be written up here one at a time, with the reasoning as well as the result.',
    /** What each write-up will cover. */
    covers: [
      'The problem',
      'The approach',
      'Key decisions',
      'How the data flows',
      'What I’d change',
    ],
  },
}
