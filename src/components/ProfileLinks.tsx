import { profile } from '../content/profile'

/** The links that exist so far, as a simple row. Renders nothing if none do. */
export function ProfileLinks({ className }: { className?: string }) {
  const links = Object.values(profile.links).filter((link) => link.href)
  if (links.length === 0) return null

  return (
    <ul className={className}>
      {links.map((link) => (
        <li key={link.label}>
          <a href={link.href} rel="me" className="link-line inline-block py-1">
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}
