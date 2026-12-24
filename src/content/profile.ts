import type { Profile, Story } from './types'

/**
 * Start here. Your name, links and headline live in this file.
 * The build prints a list of anything still empty.
 */
export const profile: Profile = {
  name: 'Luke Power',
  namePlaceholder: 'Your Name',
  siteUrl: 'https://gitlukepwr.github.io/portfolio',

  meta: {
    title: 'Data, automation and engineering in manufacturing',
    description:
      'I started in manufacturing planning. Now I use SQL, Python and automation to build data pipelines and internal tools for teams across the business.',
  },

  hero: {
    headline: ['I build tools that make', 'people’s jobs easier.'],
    intro:
      'I’m {firstName}. I started in planning at a large manufacturer. Now I use SQL, Python and automation to build data pipelines and internal tools for teams across the business, and I’m working towards data engineering.',
  },

  links: {
    linkedin: { label: 'LinkedIn', href: '' },
    github: { label: 'GitHub', href: '' },
    // Use the mailto: form, e.g. 'mailto:hello@example.com'.
    email: { label: 'Email', href: '' },
  },
}

export const story: Story = {
  heading: 'My job was to be curious.',
  // The last step mentions the move into IT. Update it once that has happened.
  steps: [
    'I joined a planning team on a Level 3 data apprenticeship, with no fixed job description. So I got involved in everything, and covered for the planners when needed.',
    'Everything was new, so I learned it piece by piece. Then I started noticing the same manual jobs coming up again and again. My first fixes were pretty bad Excel dashboards that still needed something done by hand. I scrapped them and started again, because I wanted it automated. Eventually I was digging into our SQL database.',
    'The work spread. It now reaches technical, commercial and other teams, and small automations have grown into data pipelines, dashboards and internal tools. A quick fix helps once. I’m more interested in the version that still works when the inputs change and someone else has to run it.',
    'Now it’s taking me into IT. I learn by building, with heavy use of AI along the way. I start with a real problem, get something working, find out where it breaks, then go and learn why.',
  ],
}

export const contact = {
  heading: 'Talk to me about planning, data, or the messy part in between.',
}
