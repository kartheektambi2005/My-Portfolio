import { education } from '../../data/education'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <SectionHeading id="education-title" eyebrow="Education" title="Where I studied" />
      <ol className="relative flex flex-col gap-6 border-l border-line pl-6 md:pl-8">
        {education.map((e, i) => (
          <li key={e.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[calc(1.5rem+5px)] top-7 h-2.5 w-2.5 rounded-full bg-accent md:-left-[calc(2rem+5px)]"
            />
            <Reveal delay={i * 0.1} className="glass rounded-3xl p-6">
              <p className="text-sm font-medium text-accent">{e.years}</p>
              <h3 className="mt-1 font-display text-xl font-semibold">{e.degree}</h3>
              <p className="mt-1 text-muted">
                {e.url ? (
                  <a href={e.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent">
                    {e.school}
                  </a>
                ) : (
                  e.school
                )}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
