import type { Project } from '../../data/projects'
import { Chip } from '../ui/Chip'
import { Counter } from '../ui/Counter'
import { TiltCard } from '../ui/TiltCard'
import { ProjectLinks } from './ProjectLinks'

// "TaskFlow" -> "TF", "Villa Real Estate" -> "VR", "GitSync-AI" -> "GA"
function monogram(name: string): string {
  const parts = name.replace(/([a-z])([A-Z])/g, '$1 $2').split(/[\s-]+/)
  return parts
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
}

interface ProjectCardProps {
  project: Project
  onOpen: (project: Project) => void
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <TiltCard className="h-full">
      <article
        onClick={() => onOpen(project)}
        className="glass flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl transition-colors hover:border-accent"
      >
        <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-gradient-to-br from-accent/35 via-bg-soft to-bg">
          {project.image ? (
            <img
              src={project.image.src}
              alt={project.image.alt}
              width={960}
              height={600}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          ) : (
            <div aria-hidden="true" className="grid h-full w-full place-items-center">
              <div className="hero-grid opacity-50" />
              <span className="relative font-display text-6xl font-bold tracking-tight text-accent">
                {monogram(project.name)}
              </span>
            </div>
          )}
          <span className="absolute left-4 top-4 rounded-full bg-bg/80 px-3 py-1 text-xs font-medium text-text">
            {project.kind}
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-4 p-6">
          <div>
            <h3 className="font-display text-2xl font-semibold">
              {project.name}
              {project.featured && (
                <span className="ml-3 align-middle rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-contrast">
                  Featured
                </span>
              )}
            </h3>
            <p className="mt-2 text-muted">{project.problem}</p>
          </div>

          <ul aria-label="Technologies" className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </ul>

          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-muted marker:text-accent">
            {project.outcomes.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>

          {project.stat && (
            <p className="text-sm text-muted">
              <span className="font-display text-3xl font-semibold text-accent">
                <Counter value={project.stat.value} />
              </span>{' '}
              {project.stat.label}
            </p>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
            <ProjectLinks project={project} />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onOpen(project)
              }}
              className="min-h-11 rounded-full px-4 text-sm font-medium text-accent hover:underline"
            >
              Details<span className="sr-only"> of {project.name}</span>
            </button>
          </div>
        </div>
      </article>
    </TiltCard>
  )
}
