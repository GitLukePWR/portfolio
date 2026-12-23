import { ArrowUpRight, Plus } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { work } from '../content/projects'
import type { Project, ProjectImage } from '../content/types'

export function Projects({ projects }: { projects: Project[] }) {
  return projects.length > 0 ? <CaseStudies projects={projects} /> : <NothingPublicYet />
}

/** A short, deliberate note. It takes little room and promises nothing false. */
function NothingPublicYet() {
  const { lead, body, covers } = work.empty

  return (
    <section
      id="projects"
      data-tone="ground"
      aria-labelledby="projects-heading"
      className="pb-(--section-y)"
    >
      <Reveal className="shell">
        <div className="grid gap-x-6 gap-y-4 border-t border-(--rule) pt-8 md:grid-cols-12">
          <h2 id="projects-heading" className="font-semibold md:col-span-3">
            {work.heading}
          </h2>
          <div className="md:col-span-9 lg:col-span-7">
            <p className="title max-w-[20ch]">{lead}</p>
            <p className="mt-5 max-w-[34rem]">{body}</p>
          </div>
        </div>
        <ul className="project-outline" aria-label="What each write-up will cover">
          {covers.map((item) => (
            <li key={item} className="zone-horizon">
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

function CaseStudies({ projects }: { projects: Project[] }) {
  // Lets a link such as /#project-slug open the right case study.
  useEffect(() => {
    const open = () => {
      const target = document.getElementById(location.hash.slice(1))
      if (target instanceof HTMLDetailsElement) target.open = true
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [])

  return (
    <Section id="projects" tone="ground" heading={work.heading}>
      <div className="mt-[clamp(3rem,6vw,5rem)] border-b border-(--rule)">
        {projects.map((project) => (
          <CaseStudy key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  )
}

function CaseStudy({ project }: { project: Project }) {
  const { slug, title, summary, year, problem, approach, technologies, decisions } = project
  const { diagrams, screenshots, links, lessons } = project

  return (
    <details id={slug} className="case-study border-t border-(--rule)">
      <summary className="shell grid cursor-pointer grid-cols-[1fr_auto] gap-x-6 gap-y-3 py-[clamp(1.75rem,2.8vw,2.75rem)] md:grid-cols-12">
        <h3 className="title md:col-span-6">{title}</h3>
        <span className="order-last block max-w-[32rem] md:order-none md:col-span-5">
          {summary}
          {year && <span className="mt-2 block text-small text-(--fg-soft)">{year}</span>}
        </span>
        <Plus aria-hidden="true" strokeWidth={1.5} className="case-study-mark md:justify-self-end" />
      </summary>

      <div className="shell grid gap-y-12 pt-4 pb-[clamp(3rem,6vw,6rem)]">
        {problem && <Part title="The problem">
            <p className="text-lead">{problem}</p>
          </Part>}
        {approach && <Part title="The approach">
            <p>{approach}</p>
          </Part>}
        {!!technologies?.length && (
          <Part title="Built with">
            <p>{technologies.join(', ')}</p>
          </Part>
        )}
        {!!diagrams?.length && <Images title="How the data flows" images={diagrams} />}
        {!!decisions?.length && (
          <Part title="Key decisions">
            <dl className="grid gap-6">
              {decisions.map(({ choice, reason }) => (
                <div key={choice}>
                  <dt className="font-semibold">{choice}</dt>
                  <dd className="mt-1">{reason}</dd>
                </div>
              ))}
            </dl>
          </Part>
        )}
        {!!screenshots?.length && <Images title="What it looks like" images={screenshots} />}
        {!!lessons?.length && (
          <Part title="What I’d change">
            <ul className="grid gap-3">
              {lessons.map((lesson) => (
                <li key={lesson}>{lesson}</li>
              ))}
            </ul>
          </Part>
        )}
        {!!links?.length && (
          <Part title="See it">
            <ul className="flex flex-wrap gap-x-7 gap-y-2">
              {links.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="link-line inline-flex items-center gap-1 py-1">
                    {label}
                    <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.75} />
                  </a>
                </li>
              ))}
            </ul>
          </Part>
        )}
      </div>
    </details>
  )
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-6 gap-y-3 md:grid-cols-12">
      <h4 className="font-semibold md:col-span-3">{title}</h4>
      <div className="max-w-[40rem] md:col-span-8">{children}</div>
    </section>
  )
}

function Images({ title, images }: { title: string; images: ProjectImage[] }) {
  return (
    <section>
      <h4 className="mb-4 font-semibold">{title}</h4>
      <div className="grid gap-8">
        {images.map(({ src, alt, width, height, caption }) => (
          <figure key={src}>
            <img
              src={src}
              alt={alt}
              width={width}
              height={height}
              loading="lazy"
              decoding="async"
              className="h-auto w-full"
            />
            {caption && (
              <figcaption className="mt-3 text-small text-(--fg-soft)">{caption}</figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  )
}
