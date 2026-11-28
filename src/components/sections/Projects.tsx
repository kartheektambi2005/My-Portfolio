import { LayoutGroup, motion } from 'motion/react'
import { useState } from 'react'
import { projects, type Project } from '../../data/projects'
import type { Role } from '../../data/roles'
import { orderProjects } from '../../lib/roleOrder'
import { ProjectCard } from '../projects/ProjectCard'
import { ProjectModal } from '../projects/ProjectModal'
import { SectionHeading } from '../ui/SectionHeading'

const spring = { type: 'spring', stiffness: 300, damping: 34 } as const

export function Projects({ role }: { role: Role }) {
  const [selected, setSelected] = useState<Project | null>(null)
  const ordered = orderProjects(projects, role)

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <SectionHeading id="projects-title" eyebrow="Projects" title="Things I have built">
        Open a project for the full story. Ordered for the {role.label} view.
      </SectionHeading>

      <LayoutGroup>
        <ul className="grid gap-6 md:grid-cols-2">
          {ordered.map((project) => (
            <motion.li
              key={project.id}
              layout
              transition={spring}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
            >
              <ProjectCard project={project} onOpen={setSelected} />
            </motion.li>
          ))}
        </ul>
      </LayoutGroup>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
