import { profile } from '@/lib/portfolio-data'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 opacity-30 blur-2xl"
        style={{
          background:
            'radial-gradient(60% 100% at 50% 100%, var(--violet), transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-6 py-10 text-center">
        <p className="font-heading text-lg font-semibold">
          {profile.name}
        </p>
        <p className="mx-auto mt-2 max-w-md text-pretty text-sm text-muted-foreground">
          {profile.tagline}
        </p>
        <p className="mt-6 text-xs text-muted-foreground">
          {'\u00A9'} {new Date().getFullYear()} {profile.name}. Built with
          intelligence.
        </p>
      </div>
    </footer>
  )
}
