import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { direction, stages } from '../content/direction'

/** Two runs on a plan. The first is under way. The second is booked in. */
export function Direction() {
  return (
    <Section id="direction" tone="ground" heading={direction.heading} intro={direction.intro}>
      <ol className="direction mt-[clamp(3rem,6vw,5.5rem)]">
        {stages.map((stage, index) => (
          <li key={stage.title} className="direction-stage">
            <Reveal effect="wipe" delay={index * 0.35} className={`direction-bar zone-${stage.zone}`}>
              <div>
                <p className="mb-2 font-semibold">{stage.when}</p>
                <h3 className="title max-w-[13ch]">{stage.title}</h3>
                <p className="mt-3">{stage.detail}</p>
              </div>
            </Reveal>
            <ul className="direction-focus">
              {stage.focus.map((focus) => (
                <li key={focus}>{focus}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
