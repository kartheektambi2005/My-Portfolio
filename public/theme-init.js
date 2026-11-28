// Runs before first paint so the saved theme never flashes. Kept external for a strict CSP.
try {
  var saved = localStorage.getItem('theme')
  var theme = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
  document.documentElement.dataset.theme = theme
} catch {
  document.documentElement.dataset.theme = 'dark'
}
