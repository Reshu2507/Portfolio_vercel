'use client'

import { useEffect } from 'react'

/**
 * Adds the `is-visible` class to any element with the `reveal` class
 * once it scrolls into view, using a single shared IntersectionObserver.
 */
export function useReveal() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('.reveal'),
    )

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' },
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}
