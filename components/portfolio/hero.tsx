'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Download, MapPin } from 'lucide-react'
import { profile, rotatingTaglines } from '@/lib/portfolio-data'
import { NeuralCanvas } from './neural-canvas'

function useTypewriter(words: string[]) {
  const [text, setText] = useState('')

  useEffect(() => {
    let wordIndex = 0
    let charIndex = 0
    let deleting = false
    let timeout: ReturnType<typeof setTimeout>

    const tick = () => {
      const current = words[wordIndex]
      if (!deleting) {
        charIndex++
        setText(current.slice(0, charIndex))
        if (charIndex === current.length) {
          deleting = true
          timeout = setTimeout(tick, 1600)
          return
        }
      } else {
        charIndex--
        setText(current.slice(0, charIndex))
        if (charIndex === 0) {
          deleting = false
          wordIndex = (wordIndex + 1) % words.length
        }
      }
      timeout = setTimeout(tick, deleting ? 45 : 90)
    }

    timeout = setTimeout(tick, 400)
    return () => clearTimeout(timeout)
  }, [words])

  return text
}

export function Hero() {
  const typed = useTypewriter(rotatingTaglines)
  const headingRef = useRef<HTMLHeadingElement>(null)

  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24"
    >
      <NeuralCanvas />
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <span className="reveal inline-flex items-center gap-2 rounded-full border border-border bg-card/40 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur">
          <MapPin className="size-3.5 text-cyan" />
          {profile.location}
        </span>

        <h1
          ref={headingRef}
          className="reveal mt-6 text-balance font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
        >
          Transforming Data into{' '}
          <span className="text-gradient">Intelligence.</span>
        </h1>

        <p className="reveal mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          {profile.role}
        </p>

        <p className="reveal mt-3 font-mono text-base text-cyan sm:text-lg">
          <span className="caret">{typed}</span>
        </p>

        <div className="reveal mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            onClick={() =>
              document
                .getElementById('projects')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 font-medium text-primary-foreground shadow-lg transition-transform hover:scale-[1.03]"
            style={{
              background: 'linear-gradient(110deg, var(--violet), var(--cyan))',
            }}
          >
            View Projects
            <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document
                .getElementById('contact')
                ?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card/30 px-7 font-medium backdrop-blur transition-colors hover:border-cyan hover:text-cyan"
          >
            <Download className="size-4" />
            Download Resume
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground">
        <ArrowDown className="size-5 animate-bounce" aria-hidden="true" />
      </div>
    </section>
  )
}
