import { useEffect, useRef } from 'react'
import { LuX } from 'react-icons/lu'
import type { Project } from '../../data/projects'
import { Chip } from '../ui/Chip'
import { Counter } from '../ui/Counter'
import { ProjectLinks } from './ProjectLinks'

interface ProjectModalProps {
  project: Project
  onClose: () => void
}

/** A native <dialog>: focus is trapped, Escape closes it, and focus returns to the opener. */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      data-lenis-prevent
      className="project-dialog m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-3xl border border-line bg-bg-soft p-0 text-text"
    >
      <div className="flex flex-col gap-5 p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 text-sm font-medium uppercase tracking-widest text-accent">{project.kind}</p>
            <h2 id="project-dialog-title" className="font-display text-3xl font-semibold">
              {project.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close project details"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line hover:border-accent hover:text-accent"
          >
            <LuX aria-hidden size={20} />
          </button>
        </div>

        {project.image && (
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={960}
            height={600}
            decoding="async"
            className="aspect-[16/10] w-full rounded-2xl border border-line object-cover object-top"
          />
        )}

        <section aria-label="Problem">
          <h3 className="mb-1 text-sm font-medium text-muted">The problem</h3>
          <p className="text-lg">{project.problem}</p>
        </section>

        <p className="text-muted">{project.description}</p>

        <ul aria-label="Technologies" className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </ul>

        <section aria-label="Outcomes">
          <h3 className="mb-2 text-sm font-medium text-muted">What it does</h3>
          <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-accent">
            {project.outcomes.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>

        {project.stat && (
          <p className="text-muted">
            <span className="font-display text-4xl font-semibold text-accent">
              <Counter value={project.stat.value} />
            </span>{' '}
            {project.stat.label}
          </p>
        )}

        <ProjectLinks project={project} />
      </div>
    </dialog>
  )
}
