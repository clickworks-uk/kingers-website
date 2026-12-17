import { useEffect } from 'react'

/**
 * Adds `is-visible` to every `.reveal` element once it scrolls into view.
 * One observer for the whole document keeps this cheap on long pages.
 */
export function useReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal')

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'))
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
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}
