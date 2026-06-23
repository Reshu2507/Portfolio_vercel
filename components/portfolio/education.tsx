'use client'

import { useEffect, useRef, useState } from 'react'
import { GraduationCap } from 'lucide-react'
import { education } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'

function useCountUp(target: number, run: boolean, duration = 1500) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!run) return
    let raf = 0
    let start: number | null = null

    const step = (ts: number) => {
      if (start === null) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Number((target * eased).toFixed(2)))
      if (progress < 1) raf = requestAnimationFrame(step)
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, run, duration])

  return value
}

export function Education() {
  const [run, setRun] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const cgpa = useCountUp(education.cgpa, run)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setRun(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="education" className="mx-auto max-w-4xl px-6 py-24">
      <SectionHeading eyebrow="Academics" title="Education" />

      <div ref={cardRef} className="reveal mt-14">
        <div className="glass grid items-center gap-8 rounded-2xl border border-border p-8 sm:grid-cols-[1fr_auto]">
          <div>
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-cyan">
              <GraduationCap className="size-5" />
            </span>
            <h3 className="mt-5 font-heading text-2xl font-semibold">
              {education.degree}
            </h3>
            <p className="mt-1 text-muted-foreground">{education.school}</p>
            <p className="mt-1 font-mono text-sm text-muted-foreground">
              {education.period}
            </p>
          </div>

          <div className="flex flex-col items-center rounded-2xl border border-border bg-secondary/30 px-8 py-6 text-center">
            <span className="font-heading text-5xl font-bold tabular-nums text-gradient">
              {cgpa.toFixed(2)}
            </span>
            <span className="mt-1 text-sm text-muted-foreground">CGPA / 10</span>
          </div>
        </div>
      </div>
    </section>
  )
}
