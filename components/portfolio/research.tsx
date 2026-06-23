import { FileText } from 'lucide-react'
import { research } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'

export function Research() {
  return (
    <section id="research" className="mx-auto max-w-4xl px-6 py-24">
      <SectionHeading eyebrow="Publication" title="Research" />

      <div className="reveal mt-14">
        <article className="glass relative overflow-hidden rounded-2xl border border-border p-8">
          <span
            className="absolute left-0 top-0 h-full w-1"
            style={{
              background: 'linear-gradient(to bottom, var(--violet), var(--cyan))',
            }}
            aria-hidden="true"
          />
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-cyan">
              <FileText className="size-5" />
            </span>
            <span className="rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs uppercase tracking-wide text-muted-foreground">
              {research.type}
            </span>
          </div>

          <h3 className="mt-5 text-balance font-heading text-2xl font-semibold leading-snug">
            {research.title}
          </h3>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            {research.description}
          </p>
        </article>
      </div>
    </section>
  )
}
