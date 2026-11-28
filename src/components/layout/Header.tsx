import { useState } from 'react'
import { LuMenu, LuX } from 'react-icons/lu'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3">
      <div className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full py-1.5 pl-5 pr-1.5">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight">
          Kartheek<span className="text-accent">.</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-muted transition-colors hover:text-text">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <button
            type="button"
            className="glass grid h-11 w-11 place-items-center rounded-full md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <LuX aria-hidden size={18} /> : <LuMenu aria-hidden size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Primary mobile"
          className="glass mx-auto mt-2 flex max-w-6xl flex-col rounded-3xl p-2 md:hidden"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-base text-text hover:bg-glass"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
