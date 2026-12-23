import { ArrowUpRight } from 'lucide-react'
import { EndSpace } from '../components/EndSpace'
import { Reveal } from '../components/Reveal'
import { contact, profile } from '../content/profile'

export function Contact() {
  return (
    <section
      id="contact"
      data-tone="signal"
      aria-labelledby="contact-heading"
      className="flex min-h-[calc(100svh-var(--header-h)+var(--end-space,0px))] flex-col pt-(--section-y)"
    >
      <div className="shell flex grow flex-col justify-between gap-y-16">
        <Reveal as="h2" id="contact-heading" className="heading max-w-[16ch]">
          {contact.heading}
        </Reveal>

        <div>
          <ul className="contact-links">
            {Object.values(profile.links).map(({ label, href, display }) => (
              <li key={label}>
                {href ? (
                  <a href={href} rel="me" className="contact-link">
                    <span className="title">{label}</span>
                    <span className="contact-address">
                      {display ?? href.replace(/^(mailto:|https?:\/\/(www\.)?)/, '')}
                    </span>
                    <ArrowUpRight aria-hidden="true" strokeWidth={1.5} />
                  </a>
                ) : (
                  <p className="contact-link" data-empty>
                    <span className="title">{label}</span>
                    <span className="contact-address">Link to be added</span>
                  </p>
                )}
              </li>
            ))}
          </ul>
          <footer className="flex justify-between gap-6 py-7 text-small">
            <p>{profile.name || profile.namePlaceholder}</p>
            <a href="#top" className="link-line">
              Back to the start
            </a>
          </footer>
        </div>
      </div>
      <EndSpace />
    </section>
  )
}
