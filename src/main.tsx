import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import type { Project } from './content/types'
import './styles.css'
import './sections.css'

async function start() {
  let projects: Project[] | undefined

  // Development only: open /?sample to see the project layout with example content.
  if (import.meta.env.DEV && new URLSearchParams(location.search).has('sample')) {
    projects = (await import('./content/projects.sample')).sampleProjects
  }

  const root = document.getElementById('root')!
  const app = (
    <StrictMode>
      <App projects={projects} />
    </StrictMode>
  )

  // The build writes the page into the HTML. Development starts from nothing.
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
}

void start()
