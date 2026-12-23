import { useEffect, useRef, useState } from 'react'
import { PrincipleDrawing } from '../components/PrincipleDrawing'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { principles, thinking } from '../content/experience'
import type { Principle } from '../content/types'

/**
 * On wide screens the drawing stays put and changes as each principle
 * reaches the middle of the window. On small screens each has its own.
 */
export function Thinking() {
  const list = useRef<HTMLOListElement>(null)
  const [current, setCurrent] = useState(-1)

  useEffect(() => {
    const items = [...(list.current?.children ?? [])]

    // The current principle is the last one to have crossed the middle. Working
    // it out from scratch each time means a fast scroll cannot skip any.
    const update = () => {
      const middle = window.innerHeight / 2
      setCurrent(items.filter((item) => item.getBoundingClientRect().top < middle).length - 1)
    }

    const observer = new IntersectionObserver(update, { rootMargin: '0px 0px -50% 0px' })
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <Section id="approach" tone="deep" heading={thinking.heading} intro={thinking.intro}>
      <div className="shell mt-[clamp(3rem,5vw,4rem)] grid gap-x-6 md:grid-cols-12">
        <div className="hidden md:col-span-6 md:block">
          <div className="sticky top-[calc(50vh-min(18vw,15rem))]">
            <div className="grid max-w-[40rem]">
              {principles.map(({ title, figure }, index) => (
                <PrincipleDrawing
                  key={title}
                  figure={figure}
                  active={index === Math.max(current, 0)}
                  className="[grid-area:1/1]"
                />
              ))}
            </div>
          </div>
        </div>
        <ol ref={list} className="md:col-span-5 md:col-start-8 md:pb-[8vh]">
          {principles.map((principle, index) => (
            <PrincipleItem
              key={principle.title}
              principle={principle}
              active={current === index}
            />
          ))}
        </ol>
      </div>
    </Section>
  )
}

function PrincipleItem({ principle, active }: { principle: Principle; active: boolean }) {
  const { title, cue, note, figure } = principle

  return (
    <li
      data-active={active}
      className="principle flex flex-col justify-center py-9 md:min-h-[44vh] md:py-0"
    >
      <Reveal className="mb-6 md:hidden">
        <PrincipleDrawing figure={figure} className="max-w-[22rem]" />
      </Reveal>
      <h3 className="title max-w-[14ch]">{title}</h3>
      <p className="principle-cue mt-3">{cue}</p>
      <p className="mt-4 max-w-[29rem] text-pretty text-(--fg-soft)">{note}</p>
    </li>
  )
}
