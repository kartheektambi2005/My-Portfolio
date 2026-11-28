import { useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

/** Types `text` once, character by character. Reduced motion shows it all at once. */
export function useTypewriter(text: string, startDelay = 800, speed = 55): string {
  const reduceMotion = useReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (reduceMotion) return
    let typed = 0
    let interval: number | undefined
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        typed += 1
        setCount(typed)
        if (typed >= text.length) window.clearInterval(interval)
      }, speed)
    }, startDelay)
    return () => {
      window.clearTimeout(start)
      window.clearInterval(interval)
    }
  }, [text, reduceMotion, startDelay, speed])

  return reduceMotion ? text : text.slice(0, count)
}
