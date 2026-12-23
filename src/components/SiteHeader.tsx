import { useEffect, useRef, useState } from 'react'
import { profile } from '../content/profile'
import { ProfileLinks } from './ProfileLinks'

export interface NavItem {
  id: string
  label: string
}

/** The section colours from styles.css, as hex for the browser's own bars. */
const barColours = {
  ground: '#b4d1c2',
  pale: '#e4f0e9',
  deep: '#142a23',
  signal: '#fa6e22',
}

type Tone = keyof typeof barColours

/**
 * Colours everything outside the page: the browser's bars, and the canvas
 * that shows when you pull past either end.
 */
function paintSurroundings(top: Tone, bottom: Tone) {
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', barColours[top])
  // There is one canvas for both ends, so it follows the nearer one.
  const canvas = window.scrollY < window.innerHeight / 2 ? top : bottom
  document.documentElement.style.backgroundColor = `var(--color-${canvas})`
}

/**
 * Tracks where the reader is.
 *
 * A reading line moves from the top of the window to the bottom as the page
 * scrolls, so the first section starts at zero and the last one can finish.
 * Progress goes straight to CSS. React only re-renders when a section changes.
 */
function useReadingPosition(items: NavItem[]) {
  const header = useRef<HTMLElement>(null)
  const [active, setActive] = useState<string | null>(null)
  const [tone, setTone] = useState('ground')

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const bar = header.current
      if (!bar) return

      const top = bar.offsetHeight
      const spare = document.querySelector<HTMLElement>('[data-end-space]')?.offsetHeight ?? 0
      const range = document.documentElement.scrollHeight - window.innerHeight - spare
      const page = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0
      const line = top + page * (window.innerHeight - top)
      bar.style.setProperty('--page', page.toFixed(4))

      let current: string | null = null
      for (const { id } of items) {
        const box = document.getElementById(id)?.getBoundingClientRect()
        if (!box) continue
        const progress = Math.min(1, Math.max(0, (line - box.top) / box.height))
        bar.style.setProperty(`--progress-${id}`, progress.toFixed(4))
        if (box.top <= line && box.bottom > line) current = id
      }
      setActive(current)

      // The header takes the tone of whatever is directly beneath it.
      let above: Tone = 'ground'
      let below: Tone = 'ground'
      for (const section of document.querySelectorAll<HTMLElement>('main > [data-tone]')) {
        const start = section.getBoundingClientRect().top
        const tone = section.dataset.tone as Tone
        if (start <= top + 1) above = tone
        if (start < window.innerHeight - 1) below = tone
      }
      setTone(above)
      paintSurroundings(above, below)
    }

    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [items])

  return { header, active, tone }
}

export function SiteHeader({ items }: { items: NavItem[] }) {
  const { header, active, tone } = useReadingPosition(items)
  const menu = useRef<HTMLDialogElement>(null)
  const name = profile.name || profile.namePlaceholder

  return (
    <>
      <header
        ref={header}
        data-tone={tone}
        className="sticky top-0 z-20 transition-colors duration-300"
      >
        <div className="shell flex h-(--header-h) items-stretch justify-between gap-8">
          <a href="#top" className="flex items-center text-body font-semibold tracking-[-0.01em]">
            {name}
          </a>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex h-full gap-7 lg:gap-9">
              {items.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? 'true' : undefined}
                    className="nav-link"
                    style={{ '--progress': `var(--progress-${id}, 0)` } as React.CSSProperties}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            data-needs-script
            aria-haspopup="dialog"
            className="-mr-3 cursor-pointer px-3 text-body font-semibold md:hidden"
            onClick={() => menu.current?.showModal()}
          >
            Menu
          </button>
        </div>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-(--page) bg-(--fg) md:hidden"
        />
      </header>

      <dialog ref={menu} data-tone="deep" aria-label="Menu" className="site-menu">
        <div className="shell flex min-h-full flex-col pb-8">
          <div className="flex h-(--header-h) items-stretch justify-between">
            <span className="flex items-center text-body font-semibold tracking-[-0.01em]">
              {name}
            </span>
            <button
              type="button"
              className="-mr-3 cursor-pointer px-3 text-body font-semibold"
              onClick={() => menu.current?.close()}
            >
              Close
            </button>
          </div>
          <nav aria-label="Main" className="my-auto py-8">
            <ul>
              {items.map(({ id, label }, index) => (
                <li
                  key={id}
                  className="site-menu-item border-t border-(--rule) last:border-b"
                  style={{ '--i': index } as React.CSSProperties}
                >
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? 'true' : undefined}
                    className="heading flex items-center justify-between py-3 [font-size:clamp(1.75rem,9vw,3rem)]"
                    onClick={() => menu.current?.close()}
                  >
                    {label}
                    {active === id && (
                      <span aria-hidden="true" className="h-[0.4em] w-[1.1em] bg-signal" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ProfileLinks className="flex flex-wrap gap-x-7 gap-y-2" />
        </div>
      </dialog>
    </>
  )
}
