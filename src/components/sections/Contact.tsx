import { LuGithub, LuLinkedin, LuMail, LuMapPin, LuPhone } from 'react-icons/lu'
import { profile } from '../../data/profile'
import { ContactForm } from '../contact/ContactForm'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const details = [
  { icon: LuMail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: LuPhone, label: profile.phone, href: `tel:${profile.phone.replace(/-/g, '')}` },
  { icon: LuLinkedin, label: 'LinkedIn', href: profile.links.linkedin, external: true },
  { icon: LuGithub, label: 'GitHub', href: profile.links.github, external: true },
]

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <SectionHeading id="contact-title" eyebrow="Contact" title="Let us talk">
        I am open to entry-level Software Engineer, Web, Frontend and Backend roles.
      </SectionHeading>

      <div className="grid gap-8 md:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <ul className="flex flex-col gap-3">
            {details.map(({ icon: Icon, label, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="glass flex min-h-14 items-center gap-4 rounded-2xl px-5 transition-colors hover:border-accent"
                >
                  <Icon aria-hidden size={20} className="shrink-0 text-accent" />
                  <span className="break-all">{label}</span>
                </a>
              </li>
            ))}
            <li className="flex items-center gap-4 px-5 py-3 text-muted">
              <LuMapPin aria-hidden size={20} className="shrink-0 text-accent" />
              {profile.location}
            </li>
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
