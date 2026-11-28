import { LuExternalLink, LuGithub } from 'react-icons/lu'
import type { Project } from '../../data/projects'

const base = 'inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors'

/** Live Demo (when there is one) and GitHub buttons. Clicks never bubble up to the card. */
export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-2" onClick={(e) => e.stopPropagation()}>
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} bg-accent text-accent-contrast hover:brightness-110`}
        >
          <LuExternalLink aria-hidden size={16} /> Live Demo<span className="sr-only"> of {project.name}</span>
        </a>
      )}
      <a
        href={project.code}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} border border-line hover:border-accent hover:text-accent`}
      >
        <LuGithub aria-hidden size={16} /> GitHub<span className="sr-only"> repository of {project.name}</span>
      </a>
    </div>
  )
}
