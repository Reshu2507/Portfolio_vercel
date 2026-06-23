'use client'

import { useReveal } from '@/components/portfolio/use-reveal'
import { FloatingOrbs } from '@/components/portfolio/floating-orbs'
import { Navbar } from '@/components/portfolio/navbar'
import { Hero } from '@/components/portfolio/hero'
import { Skills } from '@/components/portfolio/skills'
import { Projects } from '@/components/portfolio/projects'
import { Experience } from '@/components/portfolio/experience'
import { Research } from '@/components/portfolio/research'
import { Education } from '@/components/portfolio/education'
import { Certifications } from '@/components/portfolio/certifications'
import { Contact } from '@/components/portfolio/contact'
import { Footer } from '@/components/portfolio/footer'

export default function Home() {
  useReveal()

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <FloatingOrbs />
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Research />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
