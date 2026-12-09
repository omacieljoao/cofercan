import { useLayoutEffect } from 'react'
import { REVEAL_TARGETS } from '../data/reveal'

const STAGGER_MS = 90
const MAX_DELAY_MS = 450

export function useScrollReveal() {
  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced || !('IntersectionObserver' in window)) {
      return undefined
    }

    const root = document.documentElement
    const elements = []

    REVEAL_TARGETS.forEach(({ selector, effect }) => {
      const matches = Array.from(document.querySelectorAll(selector))

      matches.forEach((element) => {
        const siblings = matches.filter((other) => other.parentElement === element.parentElement)
        const position = siblings.indexOf(element)

        element.dataset.reveal = effect
        element.style.setProperty('--reveal-delay', `${Math.min(position * STAGGER_MS, MAX_DELAY_MS)}ms`)
        elements.push(element)
      })
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    root.classList.add('reveal-ready')
    elements.forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
      root.classList.remove('reveal-ready')
      elements.forEach((element) => {
        element.classList.remove('is-visible')
        delete element.dataset.reveal
        element.style.removeProperty('--reveal-delay')
      })
    }
  }, [])
}
