import { animate, inView } from 'motion/react'
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

interface RevealProps {
  as?: 'div' | 'li' | 'p' | 'h2'
  /** 'settle' slides in from the left. 'wipe' uncovers from left to right. */
  effect?: 'settle' | 'wipe'
  delay?: number
  className?: string
  style?: CSSProperties
  id?: string
  children: ReactNode
}

const effects = {
  settle: { hidden: { opacity: 0, x: -36 }, shown: { opacity: 1, x: 0 }, duration: 0.8 },
  wipe: {
    hidden: { clipPath: 'inset(0 100% 0 0)' },
    shown: { clipPath: 'inset(0 0% 0 0)' },
    duration: 1.1,
  },
} as const

/**
 * Brings content in as it is scrolled to.
 *
 * The server sends everything visible. Only once the script is running, and
 * only for content below the fold, is anything hidden. If the script fails or
 * reduced motion is on, the page simply reads as normal.
 */
export function Reveal({
  as,
  effect = 'settle',
  delay = 0,
  children,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  // Every option takes the same props, so one of them is enough for the types.
  const Tag = (as ?? 'div') as 'div'

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (element.getBoundingClientRect().top < window.innerHeight) return

    const { hidden, shown, duration } = effects[effect]
    animate(element, hidden, { duration: 0 })

    const show = (seconds: number) =>
      animate(element, shown, {
        duration: seconds,
        delay: seconds ? delay : 0,
        ease: [0.2, 0.7, 0.1, 1],
      })

    // Keyboard users can tab ahead of the scroll, so focus reveals it as well.
    const onFocus = () => show(0)
    element.addEventListener('focusin', onFocus, { once: true })
    const stop = inView(element, () => void show(duration), { margin: '0px 0px -12% 0px' })

    return () => {
      stop()
      element.removeEventListener('focusin', onFocus)
      show(0)
    }
  }, [delay, effect])

  return (
    <Tag ref={ref} data-reveal={effect} {...props}>
      {children}
    </Tag>
  )
}
