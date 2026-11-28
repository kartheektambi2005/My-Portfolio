import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

const query = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const interactive = 'a, button, input, textarea, summary, [role="button"]'

/** A ring that trails the mouse. Desktop only; the normal cursor stays visible. */
export function Cursor() {
  const [enabled] = useState(() => window.matchMedia(query).matches)
  const [active, setActive] = useState(false)
  const [shown, setShown] = useState(false)
  const x = useSpring(useMotionValue(0), { stiffness: 500, damping: 40 })
  const y = useSpring(useMotionValue(0), { stiffness: 500, damping: 40 })

  useEffect(() => {
    if (!enabled) return
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      setShown(true)
      setActive(e.target instanceof Element && e.target.closest(interactive) !== null)
    }
    const onLeave = () => setShown(false)
    window.addEventListener('pointermove', onMove)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[200]"
    >
      <motion.div
        animate={{ scale: active ? 1.8 : 1, opacity: shown ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="-ml-4 -mt-4 h-8 w-8 rounded-full border-2 border-accent"
      />
    </motion.div>
  )
}
