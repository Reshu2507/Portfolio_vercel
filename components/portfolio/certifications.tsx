import { BadgeCheck } from 'lucide-react'
import { certifications } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'

export function Certifications() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <SectionHeading eyebrow="Credentials" title="Certifications" />

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {certifications.map((cert, i) => (
          <div
            key={cert.title}
            className="reveal glass flex items-center gap-4 rounded-2xl border border-border p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/50"
            style={{ transitionDelay: `${i * 70}ms` }}
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-cyan">
              <BadgeCheck className="size-6" />
            </span>
            <div>
              <h3 className="font-heading font-semibold leading-snug">
                {cert.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {cert.issuer} · {cert.code}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
