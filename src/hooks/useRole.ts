import { useCallback, useState } from 'react'
import { defaultRole, isRoleId, roles, type Role, type RoleId } from '../data/roles'

const STORAGE_KEY = 'role'

// Priority: ?role= in the URL, then the saved choice, then the default.
function initialRoleId(): RoleId {
  const fromUrl = new URLSearchParams(window.location.search).get('role')
  if (isRoleId(fromUrl)) return fromUrl
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isRoleId(saved)) return saved
  } catch {
    // Storage can be blocked; fall through to the default.
  }
  return defaultRole
}

export function useRole(): { role: Role; selectRole: (id: RoleId) => void } {
  const [roleId, setRoleId] = useState<RoleId>(initialRoleId)

  const selectRole = useCallback((id: RoleId) => {
    setRoleId(id)
    try {
      localStorage.setItem(STORAGE_KEY, id)
    } catch {
      // The choice still applies for this visit.
    }
    const url = new URL(window.location.href)
    url.searchParams.set('role', id)
    window.history.replaceState(null, '', url)
  }, [])

  return { role: roles.find((r) => r.id === roleId) ?? roles[0], selectRole }
}
