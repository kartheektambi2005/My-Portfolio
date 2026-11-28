import type { Role } from '../data/roles'
import type { Project } from '../data/projects'
import type { SkillGroup } from '../data/skills'

/** Projects listed in the role's order first; anything not listed keeps its place in the data file after them. */
export function orderProjects(all: Project[], role: Role): Project[] {
  const rank = (id: string) => {
    const i = role.projectOrder.indexOf(id)
    return i === -1 ? role.projectOrder.length : i
  }
  return [...all].sort((a, b) => rank(a.id) - rank(b.id))
}

/** Groups in the role's order, with the role's lead skills moved to the front of each group. */
export function orderSkillGroups(all: SkillGroup[], role: Role): SkillGroup[] {
  const groupRank = (id: string) => {
    const i = role.skillGroupOrder.indexOf(id as SkillGroup['id'])
    return i === -1 ? role.skillGroupOrder.length : i
  }
  const skillRank = (id: string) => {
    const i = role.leadSkills.indexOf(id)
    return i === -1 ? role.leadSkills.length : i
  }
  return [...all]
    .sort((a, b) => groupRank(a.id) - groupRank(b.id))
    .map((g) => ({ ...g, skills: [...g.skills].sort((a, b) => skillRank(a.id) - skillRank(b.id)) }))
}
