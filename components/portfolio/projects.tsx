'use client'

import { useRef } from 'react'
import { projects } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'

function TiltCard({
  children,
  delay,
}: {
  children: React.ReactNode
  delay: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${
      x * 6
    }deg) translateY(-4px)`
  }

  const reset = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className="reveal group relative rounded-2xl transition-transform duration-200 ease-out"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* animated gradient border */}
      <div
        className="absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: 'linear-gradient(130deg, var(--violet), var(--cyan))',
        }}
        aria-hidden="true"
      />
      <div className="glass relative h-full rounded-2xl border border-border p-6">
        {children}
      </div>
    </div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Work"
        title="Featured Projects"
        subtitle="Selected builds across Generative AI, automation, and data engineering."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {projects.map((project, i) => (
          <TiltCard key={project.title} delay={i * 80}>
            <div className="flex h-full flex-col">
              <div className="flex items-start gap-2">
                <span className="font-mono text-xs text-muted-foreground">
                  {project.period}
                </span>
              </div>
              <h3 className="mt-4 font-heading text-xl font-semibold leading-snug">
                {project.title}
              </h3>
              <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-border bg-secondary/40 px-2.5 py-1 text-xs text-muted-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  )
}
