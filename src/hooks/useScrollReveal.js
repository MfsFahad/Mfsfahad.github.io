import { useEffect, useRef } from 'react'

export function useScrollReveal() {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Mark the section, not each item, so items React adds or updates later stay visible
            entry.target.classList.add('revealed')
          }
        })
      },
      { threshold: 0, rootMargin: '0px 0px -50px 0px' }
    )

    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return ref
}
