import { PlannerFigure } from '../components/PlannerFigure'
import { ProfileLinks } from '../components/ProfileLinks'
import { profile } from '../content/profile'

export function Hero() {
  const { headline, intro } = profile.hero
  const name = profile.name || profile.namePlaceholder

  return (
    <section id="top" data-tone="ground" className="overflow-x-clip">
      <div className="shell pt-[clamp(1.25rem,2vw,2.25rem)] pb-10">
        <h1 className="display -ml-[0.04em]">
          {headline.map((line, index) => (
            <span
              key={line}
              className="hero-line md:block"
              style={{ '--from': index % 2 ? '-0.55em' : '0.8em' } as React.CSSProperties}
            >
              {line}{' '}
            </span>
          ))}
        </h1>

        <div className="mt-[clamp(1.5rem,2.2vw,2.25rem)] mb-[clamp(3.75rem,5vw,4.5rem)] grid gap-x-6 gap-y-5 md:grid-cols-12">
          <p className="max-w-[52rem] text-[clamp(1.25rem,1.1rem+0.5vw,1.5rem)] leading-[1.4] md:col-span-8">
            {intro.replace('{firstName}', name.split(' ')[0]!)}
          </p>
          <div className="flex flex-wrap items-end gap-x-7 gap-y-1 md:col-span-4 md:col-start-9 md:justify-end">
            <a href="#work" className="link-line inline-block py-1">
              What I work on
            </a>
            <ProfileLinks className="flex flex-wrap gap-x-7 gap-y-1" />
            <a href="#contact" className="link-line inline-block py-1">
              Get in touch
            </a>
          </div>
        </div>

        <PlannerFigure />
      </div>
    </section>
  )
}
