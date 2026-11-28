const KEY = 'loader-seen'

/** The loader plays once per browser session, and never for visitors who prefer reduced motion. */
export const loaderEnabled = (() => {
  try {
    return sessionStorage.getItem(KEY) !== '1' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return true
  }
})()

export function markLoaderSeen() {
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {
    // Without storage the loader simply plays again next visit.
  }
}
