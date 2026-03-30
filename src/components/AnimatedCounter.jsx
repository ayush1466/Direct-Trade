import { useCounter } from '../hooks/useCounter'

/**
 * AnimatedCounter — counts up from 0 to `target` on scroll-in.
 *
 * @param {number} target   - The final value
 * @param {string} prefix   - Optional prefix (e.g. '₹', '$')
 * @param {string} suffix   - Optional suffix (e.g. '%', 'k', '+')
 * @param {number} duration - Animation duration in ms
 */
export function AnimatedCounter({ target, prefix = '', suffix = '', duration = 2000, className = '' }) {
  const [ref, count] = useCounter(target, duration)

  return (
    <span ref={ref} className={className}>
      {prefix}
      <span className="count-up tabular-nums">{count.toLocaleString()}</span>
      {suffix}
    </span>
  )
}
