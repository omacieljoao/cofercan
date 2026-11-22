import { useEffect, useState } from 'react'

const TRIGGER_OFFSET = 140

function findActiveSection(ids) {
  const reachedBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2

  if (reachedBottom) {
    return ids[ids.length - 1]
  }

  let current = null

  for (const id of ids) {
    const section = document.getElementById(id)

    if (section && section.getBoundingClientRect().top <= TRIGGER_OFFSET) {
      current = id
    }
  }

  return current
}

export function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    function handleScroll() {
      setActiveId(findActiveSection(ids))
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [ids])

  return activeId
}
