import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { Counter } from '../ui/Counter'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

// Both numbers come straight from the projects list, so they can never be wrong.
const stats = [
  { value: projects.length, label: 'Projects built' },
  { value: projects.filter((p) => p.live).length, label: 'Live demos online' },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <SectionHeading id="about-title" eyebrow="About" title="Building things that work for everyone" />
      <div className="grid gap-10 md:grid-cols-[1.6fr_1fr]">
        <Reveal className="flex flex-col gap-4 text-lg text-muted">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="grid grid-cols-2 gap-4 md:grid-cols-1">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-3xl p-6">
                <dt className="order-2 text-sm text-muted">{s.label}</dt>
                <dd className="font-display text-5xl font-semibold text-accent">
                  <Counter value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
