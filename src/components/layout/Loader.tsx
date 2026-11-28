import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { profile } from '../../data/profile'
import { loaderEnabled, markLoaderSeen } from '../../lib/loader'

const DURATION_MS = 1300

export function Loader() {
  const [visible, setVisible] = useState(loaderEnabled)

  useEffect(() => {
    if (!visible) return
    markLoaderSeen()
    const timer = window.setTimeout(() => setVisible(false), DURATION_MS)
    return () => window.clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[300] grid place-items-center bg-bg px-6 text-center"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-display text-2xl font-medium sm:text-4xl"
            >
              “{profile.quote}”
            </motion.p>
            <div className="h-0.5 w-40 overflow-hidden rounded-full bg-line">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: DURATION_MS / 1000, ease: 'easeInOut' }}
                className="h-full origin-left bg-accent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
