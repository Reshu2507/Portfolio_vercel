import { Mail, Phone } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'
import { SectionHeading } from './section-heading'

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.31-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.87.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.29 0 .32.22.7.83.58A12 12 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z" />
    </svg>
  )
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

const socials = [
  {
    label: 'GitHub',
    href: profile.github,
    icon: GithubIcon,
    handle: '@Reshu2507',
  },
  {
    label: 'LinkedIn',
    href: profile.linkedin,
    icon: LinkedinIcon,
    handle: 'reshma-b-cse',
  },
  {
    label: 'Email',
    href: `mailto:${profile.email}`,
    icon: Mail,
    handle: profile.email,
  },
  {
    label: 'Phone',
    href: `tel:${profile.phone.replace(/\s/g, '')}`,
    icon: Phone,
    handle: profile.phone,
  },
]

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-24">
      <SectionHeading
        eyebrow="Get in touch"
        title="Let's build something intelligent"
        subtitle="Open to AI/ML roles, research collaborations, and ambitious projects."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2">
        {socials.map((social, i) => {
          const Icon = social.icon
          const external = social.label === 'GitHub' || social.label === 'LinkedIn'
          return (
            <a
              key={social.label}
              href={social.href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="reveal group glass flex items-center gap-4 rounded-2xl border border-border p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/50 hover:shadow-[0_0_40px_-12px_var(--violet)]"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/15 text-cyan transition-transform group-hover:scale-110">
                <Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="font-heading font-semibold">{social.label}</p>
                <p className="truncate text-sm text-muted-foreground">
                  {social.handle}
                </p>
              </div>
            </a>
          )
        })}
      </div>
    </section>
  )
}
