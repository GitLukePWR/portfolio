import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { experience, problems } from '../content/experience'

export function Experience() {
  return (
    <Section id="work" tone="pale" heading={experience.heading} intro={experience.intro}>
      <ul className="mt-[clamp(3rem,6vw,6rem)]">
        {problems.map(({ situation, response }) => (
          <li key={situation} className="problem">
            <Reveal className="shell grid gap-x-6 gap-y-3 py-[clamp(1.75rem,2.8vw,2.75rem)] md:grid-cols-12">
              <h3 className="title max-w-[22ch] md:col-span-7">{situation}</h3>
              <p className="max-w-[32rem] text-[1.1875rem] md:col-span-5 md:col-start-8 md:pt-[0.35em]">
                {response}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
