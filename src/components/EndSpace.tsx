import { animate } from 'motion/react'
import { useEffect, useRef } from 'react'

/**
 * A little give at the end of the page. You can scroll slightly past the
 * footer, and once you let go it eases back.
 *
 * It has no height until the script runs, or at all with reduced motion.
 */
export function EndSpace() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const space = ref.current
    if (!space || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Shared, so the last section can grow by the same amount.
    const root = document.documentElement
    root.style.setProperty('--end-space', '3.5rem')

    let timer = 0
    let touching = false
    let settling: ReturnType<typeof animate> | null = null

    const stop = () => {
      settling?.stop()
      settling = null
    }

    const settle = () => {
      if (touching || settling) return
      const end = document.documentElement.scrollHeight - window.innerHeight
      const rest = end - space.offsetHeight
      if (window.scrollY <= rest + 1) return
      settling = animate(window.scrollY, rest, {
        duration: 0.5,
        ease: [0.2, 0.7, 0.1, 1],
        onUpdate: (top) => window.scrollTo({ top, behavior: 'instant' }),
        onComplete: () => (settling = null),
      })
    }

    const wait = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(settle, 90)
    }
    const onTouchStart = () => {
      touching = true
      stop()
    }
    const onTouchEnd = () => {
      touching = false
      wait()
    }
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY < 0) stop()
    }

    const options = { passive: true }
    window.addEventListener('scroll', wait, options)
    window.addEventListener('touchstart', onTouchStart, options)
    window.addEventListener('touchend', onTouchEnd, options)
    window.addEventListener('touchcancel', onTouchEnd, options)
    window.addEventListener('wheel', onWheel, options)
    return () => {
      stop()
      window.clearTimeout(timer)
      window.removeEventListener('scroll', wait)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('touchcancel', onTouchEnd)
      window.removeEventListener('wheel', onWheel)
      root.style.removeProperty('--end-space')
    }
  }, [])

  return <div ref={ref} aria-hidden="true" data-end-space className="h-[var(--end-space,0px)] shrink-0" />
}
