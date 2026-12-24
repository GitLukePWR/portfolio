/**
 * How settled something is. The whole site uses these three states and draws
 * them the same way: solid, hatched, outlined.
 */
export type Zone = 'practice' | 'developing' | 'horizon'

export interface ProfileLink {
  label: string
  /** Leave empty until it is real. Empty links are never clickable. */
  href: string
  /** Text shown for the link, such as a username. Falls back to the address. */
  display?: string
}

export interface Profile {
  /** Leave empty until you want it public. The page shows `namePlaceholder`. */
  name: string
  namePlaceholder: string
  /** Full address of the live site, e.g. https://example.com. Used for link previews. */
  siteUrl: string
  meta: { title: string; description: string }
  hero: {
    /** One entry per line on wide screens. Keep each under about 25 characters. */
    headline: string[]
    /** `{firstName}` is replaced with the first word of your name. */
    intro: string
  }
  links: { linkedin: ProfileLink; github: ProfileLink; email: ProfileLink }
}

export interface Story {
  heading: string
  /** Each step leads to the next. The layout draws that link. */
  steps: string[]
}

export interface Problem {
  situation: string
  response: string
}

export interface SkillGroup {
  name: string
  practice?: string[]
  developing?: string[]
  horizon?: string[]
}

export interface Principle {
  title: string
  /** The short question or prompt that goes with it. */
  cue: string
  note: string
  /** Which drawing goes with it. See components/PrincipleDrawing.tsx. */
  figure: 'scales' | 'checklist' | 'door' | 'conversation' | 'steps' | 'cause'
}

export interface DirectionStage {
  zone: Zone
  when: string
  title: string
  detail: string
  focus: string[]
}

export interface ProjectLink {
  label: string
  href: string
}

export interface ProjectImage {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
}

/** Only `slug`, `title` and `summary` are required. Empty fields are not shown. */
export interface Project {
  slug: string
  title: string
  summary: string
  year?: string
  problem?: string
  approach?: string
  technologies?: string[]
  decisions?: { choice: string; reason: string }[]
  /** Architecture or data-flow diagrams. */
  diagrams?: ProjectImage[]
  screenshots?: ProjectImage[]
  links?: ProjectLink[]
  lessons?: string[]
}
