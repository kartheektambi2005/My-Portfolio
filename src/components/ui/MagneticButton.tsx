import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import type { PointerEvent, ReactNode } from 'react'

interface MagneticButtonProps {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
  /** Set to the file name to make the link a download. */
  download?: string
  external?: boolean
}

const styles = {
  primary: 'bg-accent text-accent-contrast hover:brightness-110',
  ghost: 'glass text-text hover:border-accent hover:text-accent',
}

/** A link that leans toward a mouse pointer. Touch and keyboard users get a plain link. */
export function MagneticButton({ href, children, variant = 'primary', download, external }: MagneticButtonProps) {
  const reduceMotion = useReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })

  function onPointerMove(e: PointerEvent<HTMLAnchorElement>) {
    if (reduceMotion || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.25)
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.25)
  }

  function reset() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.a
      href={href}
      download={download}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      style={{ x, y }}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      className={`inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-medium transition-colors ${styles[variant]}`}
    >
      {children}
    </motion.a>
  )
}
