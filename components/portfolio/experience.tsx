import { Briefcase, Check } from 'lucide-react'
import { experience } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-24">
      <SectionHeading
        eyebrow="Journey"
        title="Experience"
        subtitle="Hands-on work building real Generative AI systems."
      />

      <div className="relative mt-14 pl-8">
        {/* timeline line */}
        <span
          className="absolute left-[7px] top-2 h-full w-px"
          style={{
            background:
              'linear-gradient(to bottom, var(--violet), var(--cyan), transparent)',
          }}
          aria-hidden="true"
        />

        {experience.map((item) => (
          <div key={item.role} className="reveal relative">
            <span className="absolute -left-[29px] top-1.5 flex size-4 items-center justify-center rounded-full bg-primary ring-4 ring-background">
              <span className="size-1.5 rounded-full bg-primary-foreground" />
            </span>

            <div className="glass rounded-2xl border border-border p-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-cyan">
                  <Briefcase className="size-5" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold">
                    {item.role}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.org}</p>
                </div>
              </div>

              <ul className="mt-5 space-y-2">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-cyan" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
