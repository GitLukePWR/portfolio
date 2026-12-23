import type { Project } from './types'

/**
 * Example content for checking the layout. It is never part of a build.
 * Run `npm run dev` and open /?sample to see it.
 */
export const sampleProjects: Project[] = [
  {
    slug: 'sample-full',
    title: 'Sample project with every field',
    summary: 'Example text. One or two sentences on what this is and who it is for.',
    year: '2027',
    problem: 'Example text. What was going wrong, for whom, and why it was worth fixing.',
    approach:
      'Example text. The shape of the solution in plain terms, before any detail about tools.',
    technologies: ['Python', 'SQL', 'Git'],
    decisions: [
      {
        choice: 'Example decision: load everything first, then transform',
        reason: 'Example reason. What the other options were, and what this one costs.',
      },
      {
        choice: 'Example decision: hold rows that fail a check',
        reason: 'Example reason. Why that is better than dropping or guessing them.',
      },
    ],
    diagrams: [
      {
        src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400"%3E%3Crect width="1200" height="400" fill="%23e4f0e9"/%3E%3Cpath d="M320 200h160M720 200h170" stroke="%230f221d" stroke-width="3"/%3E%3Cg fill="%23fa6e22"%3E%3Crect x="80" y="140" width="240" height="120"/%3E%3Crect x="480" y="140" width="240" height="120"/%3E%3Crect x="890" y="140" width="240" height="120"/%3E%3C/g%3E%3C/svg%3E',
        alt: 'Example diagram with three connected steps',
        width: 1200,
        height: 400,
        caption: 'Example caption.',
      },
    ],
    links: [{ label: 'Example repository', href: '#projects' }],
    lessons: ['Example lesson. Something you would do differently next time.'],
  },
  {
    slug: 'sample-short',
    title: 'Sample project with only the basics',
    summary: 'Example text. Nothing else is filled in, so nothing else is shown.',
    problem: 'Example text. Only this part has been written.',
  },
]
