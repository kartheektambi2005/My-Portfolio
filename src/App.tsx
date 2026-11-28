import { MotionConfig } from 'motion/react'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

export default function App() {
  // The site has one page. Netlify serves index.html for every path, so anything else is a 404.
  const isHome = window.location.pathname === '/'

  return (
    // "user" turns off transform animations when the visitor prefers reduced motion.
    <MotionConfig reducedMotion="user">{isHome ? <Home /> : <NotFound />}</MotionConfig>
  )
}
