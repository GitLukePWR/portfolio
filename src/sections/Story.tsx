import type { CSSProperties } from 'react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { story } from '../content/profile'

/** Each step starts where the last one led, like dependent tasks on a plan. */
export function Story() {
  return (
    <Section id="story" tone="ground" heading={story.heading} className="pt-[clamp(4rem,7vw,7.5rem)]">
      <div className="shell mt-[clamp(2.5rem,5vw,5rem)]">
        <div className="story">
          {story.steps.map((step, index) => (
            <Reveal
              key={step}
              as="p"
              className="story-step"
              style={{ '--i': index } as CSSProperties}
            >
              {step}
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
