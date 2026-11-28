import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useEffect, useRef } from 'react'

/** Counts up to a real number the first time it is visible. Reduced motion shows the number at once. */
export function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduceMotion = useReducedMotion()
  const count = useMotionValue(reduceMotion ? value : 0)
  const rounded = useTransform(count, (v) => Math.round(v))

  useEffect(() => {
    if (!inView || reduceMotion) return
    const controls = animate(count, value, { duration: 1.4, ease: 'easeOut' })
    return () => controls.stop()
  }, [inView, reduceMotion, count, value])

  return <motion.span ref={ref}>{rounded}</motion.span>
}
