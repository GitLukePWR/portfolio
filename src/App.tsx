import { LazyMotion } from 'motion/react'
import { SiteHeader, type NavItem } from './components/SiteHeader'
import { direction } from './content/direction'
import type { Project } from './content/types'
import { Contact } from './sections/Contact'
import { Direction } from './sections/Direction'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'
import { Story } from './sections/Story'
import { Thinking } from './sections/Thinking'
import { projects as publicProjects } from './content/projects'

const loadMotion = () => import('./lib/motion-features').then((module) => module.default)

export function App({ projects = publicProjects }: { projects?: Project[] }) {
  const hasProjects = projects.length > 0

  const items: NavItem[] = [
    { id: 'story', label: 'Story' },
    ...(hasProjects ? [{ id: 'projects', label: 'Projects' }] : []),
    { id: 'work', label: 'Work' },
    { id: 'skills', label: 'Skills' },
    { id: 'approach', label: 'Approach' },
    ...(direction.show ? [{ id: 'direction', label: 'Direction' }] : []),
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <LazyMotion features={loadMotion} strict>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader items={items} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Story />
        {/* Real projects earn a place near the top. Until then, a quiet note. */}
        {hasProjects && <Projects projects={projects} />}
        <Experience />
        <Skills />
        <Thinking />
        {direction.show && <Direction />}
        {!hasProjects && <Projects projects={projects} />}
        <Contact />
      </main>
    </LazyMotion>
  )
}
