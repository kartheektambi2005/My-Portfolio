import type { IconKey } from './icons'

export interface Skill {
  id: string
  label: string
  icon: IconKey
}

export type SkillGroupId = 'frontend' | 'backend' | 'tools' | 'deployment' | 'workflow'

export interface SkillGroup {
  id: SkillGroupId
  title: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      { id: 'html', label: 'HTML5', icon: 'html' },
      { id: 'css', label: 'CSS3', icon: 'css' },
      { id: 'javascript', label: 'JavaScript (ES6+)', icon: 'javascript' },
      { id: 'typescript', label: 'TypeScript', icon: 'typescript' },
      { id: 'react', label: 'React.js', icon: 'react' },
      { id: 'react-router', label: 'React Router', icon: 'reactrouter' },
      { id: 'bootstrap', label: 'Bootstrap', icon: 'bootstrap' },
      { id: 'css-modules', label: 'CSS Modules', icon: 'cssmodules' },
      { id: 'responsive', label: 'Responsive and accessible design', icon: 'accessibility' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend and data',
    skills: [
      { id: 'python', label: 'Python', icon: 'python' },
      { id: 'fastapi', label: 'FastAPI', icon: 'fastapi' },
      { id: 'mysql', label: 'MySQL', icon: 'mysql' },
      { id: 'rest', label: 'REST APIs', icon: 'rest' },
    ],
  },
  {
    id: 'tools',
    title: 'Testing and tools',
    skills: [
      { id: 'vitest', label: 'Vitest', icon: 'vitest' },
      { id: 'git', label: 'Git', icon: 'git' },
      { id: 'github', label: 'GitHub', icon: 'github' },
      { id: 'docker', label: 'Docker', icon: 'docker' },
      { id: 'vite', label: 'Vite', icon: 'vite' },
      { id: 'npm', label: 'npm', icon: 'npm' },
    ],
  },
  {
    id: 'deployment',
    title: 'Deployment',
    skills: [
      { id: 'netlify', label: 'Netlify', icon: 'netlify' },
      { id: 'vercel', label: 'Vercel', icon: 'vercel' },
      { id: 'github-pages', label: 'GitHub Pages', icon: 'githubpages' },
    ],
  },
  {
    id: 'workflow',
    title: 'Workflow',
    skills: [{ id: 'claude-code', label: 'AI-assisted development (Claude Code)', icon: 'claude' }],
  },
]
