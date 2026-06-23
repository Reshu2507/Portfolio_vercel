export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string
  title: string
  subtitle?: string
}) {
  return (
    <div className="reveal mx-auto max-w-2xl text-center">
      <span className="font-mono text-sm font-medium uppercase tracking-[0.2em] text-cyan">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-pretty text-muted-foreground">{subtitle}</p>
      )}
    </div>
  )
}
