import type { CSSProperties } from 'react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { skillGroups, skills, zones } from '../content/skills'
import type { Zone } from '../content/types'

const order: Zone[] = ['practice', 'developing', 'horizon']

/**
 * Skills drawn as a schedule. A band covers only the zones a group has
 * something in, so the outline of the chart comes from the content.
 */
export function Skills() {
  return (
    <Section id="skills" tone="pale" heading={skills.heading} intro={skills.intro} className="pt-0">
      <div className="shell mt-[clamp(3rem,6vw,5.5rem)]">
        <dl className="skills-key">
          {order.map((zone) => (
            <div key={zone}>
              <dt className="font-semibold">
                <span aria-hidden="true" className={`skills-swatch zone-${zone}`} />
                {zones[zone].name}
              </dt>
              <dd className="text-small text-(--fg-soft)">{zones[zone].meaning}</dd>
            </div>
          ))}
        </dl>

        <ul className="skills-chart">
          {skillGroups.map((group) => {
            const filled = order.filter((zone) => group[zone]?.length)
            return (
              <li key={group.name} className="skills-row">
                <h3 className="text-body leading-tight font-semibold">{group.name}</h3>
                <Reveal effect="wipe" className="skills-band">
                  {filled.map((zone) => (
                    <div
                      key={zone}
                      className={`skills-cell zone-${zone}`}
                      style={{ '--column': order.indexOf(zone) + 1 } as CSSProperties}
                    >
                      <p className="sr-only">{zones[zone].name}</p>
                      <ul>
                        {group[zone]?.map((skill) => (
                          <li key={skill}>{skill}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
