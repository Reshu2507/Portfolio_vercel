import {
  Brain,
  Cpu,
  Database,
  Cloud,
  Code2,
} from 'lucide-react'
import { skillGroups } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'

const icons = [Brain, Cpu, Database, Cloud, Code2]

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Toolkit"
        title="Skills & Technologies"
        subtitle="The stack I use to turn raw data into intelligent products."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[i % icons.length]
          return (
            <div
              key={group.category}
              className="reveal group glass rounded-2xl border border-border p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/50 hover:shadow-[0_0_40px_-12px_var(--violet)]"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-cyan transition-colors group-hover:bg-primary/25">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-heading text-lg font-semibold">
                  {group.category}
                </h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-secondary/40 px-3 py-1 text-sm text-muted-foreground transition-colors group-hover:text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}
