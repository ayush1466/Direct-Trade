import { useState, useEffect } from 'react'
import { useInView } from './useInView'

/**
 * useCounter — animates a number from 0 to `target` when element enters view.
 * Uses an ease-out quartic curve for a satisfying deceleration effect.
 *
 * @param {number} target   - Final number to count to
 * @param {number} duration - Animation duration in ms (default 2000)
 */
export function useCounter(target, duration = 2000) {
  const [count, setCount] = useState(0)
  const [ref, visible] = useInView(0.2)

  useEffect(() => {
    if (!visible) return

    const startTime = performance.now()

    const step = (now) => {
      const elapsed  = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease-out quartic
      const eased = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
      else setCount(target)
    }

    requestAnimationFrame(step)
  }, [visible, target, duration])

  return [ref, count]
}
