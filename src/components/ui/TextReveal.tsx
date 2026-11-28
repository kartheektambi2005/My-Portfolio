import { motion } from 'motion/react'

interface TextRevealProps {
  text: string
  className?: string
}

/** Words slide up out of a mask. Screen readers get the plain text once. */
export function TextReveal({ text, className }: TextRevealProps) {
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, i) => (
          <span key={i}>
            <span className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            </span>{' '}
          </span>
        ))}
      </span>
    </span>
  )
}
