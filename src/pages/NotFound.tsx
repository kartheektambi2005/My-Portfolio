import { LuArrowLeft } from 'react-icons/lu'
import { profile } from '../data/profile'

export function NotFound() {
  return (
    <main id="main" className="relative isolate grid min-h-svh place-items-center overflow-hidden px-4 text-center">
      <div aria-hidden="true" className="hero-blob hero-blob-a -z-10" />
      <div className="flex flex-col items-center gap-5">
        <p className="font-display text-8xl font-bold text-accent sm:text-9xl">404</p>
        <h1 className="font-display text-3xl font-semibold">This page does not exist</h1>
        <p className="font-display text-lg italic text-muted">“{profile.quote}”</p>
        <a
          href="/"
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 font-medium text-accent-contrast hover:brightness-110"
        >
          <LuArrowLeft aria-hidden size={18} /> Back to home
        </a>
      </div>
    </main>
  )
}
