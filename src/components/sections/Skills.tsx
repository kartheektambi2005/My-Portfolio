import { LayoutGroup, motion } from 'motion/react'
import { icons } from '../../data/icons'
import type { Role } from '../../data/roles'
import { skillGroups } from '../../data/skills'
import { orderSkillGroups } from '../../lib/roleOrder'
import { SectionHeading } from '../ui/SectionHeading'

const spring = { type: 'spring', stiffness: 300, damping: 34 } as const

export function Skills({ role }: { role: Role }) {
  const groups = orderSkillGroups(skillGroups, role)

  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <SectionHeading id="skills-title" eyebrow="Skills" title="Tools I work with">
        Ordered for the {role.label} view.
      </SectionHeading>

      <LayoutGroup>
        <ul className="grid gap-4 md:grid-cols-2">
          {groups.map((group) => (
            <motion.li
              key={group.id}
              layout
              transition={spring}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              className="glass rounded-3xl p-6"
            >
              <h3 className="mb-4 font-display text-xl font-medium">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const Icon = icons[skill.icon]
                  return (
                    <motion.li
                      key={skill.id}
                      layout="position"
                      transition={spring}
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-soft px-3.5 py-2 text-sm transition-colors hover:border-accent"
                    >
                      <Icon aria-hidden size={18} className="shrink-0 text-accent" />
                      {skill.label}
                    </motion.li>
                  )
                })}
              </ul>
            </motion.li>
          ))}
        </ul>
      </LayoutGroup>
    </section>
  )
}
