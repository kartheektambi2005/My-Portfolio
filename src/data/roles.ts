import type { ProjectId } from './projects'
import type { SkillGroupId } from './skills'

export type RoleId = 'software' | 'web' | 'frontend' | 'backend'

export interface Role {
  /** Also the value used in the URL: ?role=frontend */
  id: RoleId
  label: string
  headline: string
  intro: string
  skillGroupOrder: SkillGroupId[]
  /** Skill ids moved to the front of their group for this role. */
  leadSkills: string[]
  projectOrder: ProjectId[]
  resume: string
}

// All roles share one resume for now. Point a role at another PDF in public/resumes to change it.
const resume = '/resumes/Kartheek-Tambi-Resume.pdf'

export const defaultRole: RoleId = 'software'

export const roles: Role[] = [
  {
    id: 'software',
    label: 'Software Engineer',
    headline: 'Software engineer who ships tested, accessible apps.',
    intro:
      'I build with React, TypeScript and Python, write tests, and deploy what I make. Looking for an entry-level Software Engineer role.',
    skillGroupOrder: ['frontend', 'backend', 'tools', 'deployment', 'workflow'],
    leadSkills: ['typescript', 'react', 'python', 'git'],
    projectOrder: ['taskflow', 'shophub', 'gitsync-ai', 'donark-ai', 'villa'],
    resume,
  },
  {
    id: 'web',
    label: 'Web Developer',
    headline: 'Web developer building fast, responsive websites.',
    intro:
      'HTML, CSS, JavaScript and React, from a customised Bootstrap site to a store with 176 products. Looking for an entry-level Web Developer role.',
    skillGroupOrder: ['frontend', 'deployment', 'tools', 'backend', 'workflow'],
    leadSkills: ['html', 'css', 'javascript', 'bootstrap'],
    projectOrder: ['shophub', 'taskflow', 'villa', 'gitsync-ai', 'donark-ai'],
    resume,
  },
  {
    id: 'frontend',
    label: 'Frontend Developer',
    headline: 'Frontend developer crafting accessible React interfaces.',
    intro:
      'React 19, TypeScript and Vite, with tests, keyboard support and light and dark themes. Looking for an entry-level Frontend Developer role.',
    skillGroupOrder: ['frontend', 'tools', 'deployment', 'backend', 'workflow'],
    leadSkills: ['react', 'typescript', 'javascript', 'vitest'],
    projectOrder: ['taskflow', 'shophub', 'villa', 'donark-ai', 'gitsync-ai'],
    resume,
  },
  {
    id: 'backend',
    label: 'Backend',
    headline: 'Backend-minded developer: Python, FastAPI and MySQL.',
    intro:
      'My backend toolkit is Python, FastAPI, MySQL, REST APIs and Docker, and I am currently learning Java. Looking for an entry-level Backend or Java role.',
    skillGroupOrder: ['backend', 'tools', 'deployment', 'frontend', 'workflow'],
    leadSkills: ['python', 'fastapi', 'mysql', 'rest', 'docker'],
    projectOrder: ['gitsync-ai', 'taskflow', 'shophub', 'donark-ai', 'villa'],
    resume,
  },
]

export function isRoleId(value: string | null): value is RoleId {
  return roles.some((r) => r.id === value)
}
