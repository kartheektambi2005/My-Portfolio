import { motion } from 'motion/react'
import { roles, type RoleId } from '../../data/roles'

interface RoleSwitcherProps {
  activeId: RoleId
  onSelect: (id: RoleId) => void
}

export function RoleSwitcher({ activeId, onSelect }: RoleSwitcherProps) {
  return (
    <div role="group" aria-label="View as" className="flex w-full flex-col items-center gap-2">
      <span className="text-sm font-medium text-muted">View as</span>
      <div className="glass grid w-full max-w-sm grid-cols-2 gap-1 rounded-3xl p-1 md:flex md:w-auto md:max-w-none">
        {roles.map((r) => {
          const active = r.id === activeId
          return (
            <button
              key={r.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(r.id)}
              className={`relative min-h-11 rounded-full px-2 text-center text-[13px] font-medium transition-colors sm:px-3.5 sm:text-sm ${
                active ? 'text-accent-contrast' : 'text-text hover:text-accent'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="role-pill"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{r.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
