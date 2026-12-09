import { useEffect, useRef, useState } from 'react'

const DURATION_MS = 2000

function easeOutCubic(progress) {
  return 1 - Math.pow(1 - progress, 3)
}

export function useCountUp(target) {
  const ref = useRef(null)
  const [current, setCurrent] = useState(target)

  useEffect(() => {
    const element = ref.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!element || reduced || !('IntersectionObserver' in window)) {
      return undefined
    }

    let frame = 0
    setCurrent(0)

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) {
          return
        }

        observer.disconnect()
        const start = performance.now()

        function step(now) {
          const progress = Math.min((now - start) / DURATION_MS, 1)
          setCurrent(Math.round(target * easeOutCubic(progress)))

          if (progress < 1) {
            frame = requestAnimationFrame(step)
          }
        }

        frame = requestAnimationFrame(step)
      },
      { threshold: 0.4 },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [target])

  return [ref, current]
}
