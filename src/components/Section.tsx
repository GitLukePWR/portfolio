import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionProps {
  id: string
  tone: 'ground' | 'pale' | 'deep' | 'signal'
  heading: string
  intro?: string
  className?: string
  children?: ReactNode
}

/** Shared frame: a tone, an anchor and a heading with optional intro. */
export function Section({ id, tone, heading, intro, className = '', children }: SectionProps) {
  return (
    <section
      id={id}
      data-tone={tone}
      aria-labelledby={`${id}-heading`}
      className={`py-(--section-y) ${className}`}
    >
      <div className="shell grid gap-x-6 gap-y-7 md:grid-cols-12">
        <Reveal as="h2" id={`${id}-heading`} className="heading max-w-[13ch] md:col-span-7">
          {heading}
        </Reveal>
        {intro && (
          <Reveal
            as="p"
            delay={0.08}
            className="max-w-[34rem] self-end text-lead text-balance md:col-span-5 md:col-start-8"
          >
            {intro}
          </Reveal>
        )}
      </div>
      {children}
    </section>
  )
}
