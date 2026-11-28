import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  id: string
  eyebrow: string
  title: string
  children?: ReactNode
}

export function SectionHeading({ id, eyebrow, title, children }: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">{eyebrow}</p>
      <h2 id={id} className="font-display text-title font-semibold leading-tight tracking-tight">
        {title}
      </h2>
      {children && <p className="mt-4 text-lg text-muted">{children}</p>}
    </Reveal>
  )
}
