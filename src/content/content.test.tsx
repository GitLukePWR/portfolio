import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { App } from '../App'
import { headTags } from '../lib/head'
import { direction } from './direction'
import { profile } from './profile'
import { projects } from './projects'
import { sampleProjects } from './projects.sample'
import { skillGroups } from './skills'

const render = (list = projects) => renderToStaticMarkup(<App projects={list} />)

describe('the page', () => {
  it('has a target for every link within the page', () => {
    const html = render()
    const targets = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1])
    expect(targets.length).toBeGreaterThan(0)
    for (const target of targets) expect(html).toContain(`id="${target}"`)
  })

  it('has one main heading', () => {
    expect(render().match(/<h1/g)).toHaveLength(1)
  })

  it('never renders an empty link', () => {
    expect(render()).not.toMatch(/href=""/)
  })
})

describe('profile', () => {
  it('keeps the placeholder name out of search and sharing metadata', () => {
    expect(headTags()).not.toContain(profile.namePlaceholder)
  })
})

describe('projects', () => {
  it('leaves the section out of the navigation until there is something to show', () => {
    expect(render([])).not.toContain('href="#projects"')
    expect(render(sampleProjects)).toContain('href="#projects"')
  })

  it('moves real projects above the work section', () => {
    const withProjects = render(sampleProjects)
    expect(withProjects.indexOf('id="projects"')).toBeLessThan(withProjects.indexOf('id="work"'))
    const without = render([])
    expect(without.indexOf('id="projects"')).toBeGreaterThan(without.indexOf('id="work"'))
  })

  it('shows only the fields that have been filled in', () => {
    const html = render([{ slug: 'a', title: 'A', summary: 'B', problem: 'C' }])
    expect(html).toContain('The problem')
    for (const heading of ['The approach', 'Built with', 'Key decisions', 'See it']) {
      expect(html).not.toContain(heading)
    }
  })

  it('has a unique address for each project', () => {
    const taken = ['top', 'main', 'story', 'work', 'skills', 'approach', 'direction', 'contact']
    const ids = [...taken, 'projects', ...projects.map((project) => project.slug)]
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('skills', () => {
  it('lists each skill once', () => {
    const all = skillGroups.flatMap((group) => [
      ...(group.practice ?? []),
      ...(group.developing ?? []),
      ...(group.horizon ?? []),
    ])
    expect(new Set(all).size).toBe(all.length)
  })
})

describe('direction', () => {
  it('is in the navigation only when it is shown', () => {
    expect(render().includes('href="#direction"')).toBe(direction.show)
  })
})
