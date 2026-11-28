import { LuMoon, LuSun } from 'react-icons/lu'
import { useTheme } from '../../hooks/useTheme'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      className="glass grid h-11 w-11 place-items-center rounded-full text-text transition-colors hover:text-accent"
    >
      {theme === 'dark' ? <LuSun aria-hidden size={18} /> : <LuMoon aria-hidden size={18} />}
    </button>
  )
}
