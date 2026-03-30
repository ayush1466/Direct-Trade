import { useState, useEffect, useRef } from 'react'

/**
 * useInView — fires once when the element enters the viewport.
 * Used to trigger fade-up scroll animations across all sections.
 *
 * @param {number} threshold - 0–1, how much of the element must be visible
 * @returns {[ref, isVisible]}
 */
export function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect() // fire once
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, visible]
}
