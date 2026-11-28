import { LuGithub, LuLinkedin, LuMail } from 'react-icons/lu'
import { profile } from '../../data/profile'

const social = [
  { icon: LuGithub, label: 'GitHub', href: profile.links.github },
  { icon: LuLinkedin, label: 'LinkedIn', href: profile.links.linkedin },
  { icon: LuMail, label: 'Email', href: `mailto:${profile.email}` },
]

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-10 text-center">
        <p className="font-display text-xl italic text-accent">“{profile.quote}”</p>
        <ul className="flex gap-3">
          {social.map(({ icon: Icon, label, href }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="glass grid h-11 w-11 place-items-center rounded-full transition-colors hover:border-accent hover:text-accent"
              >
                <Icon aria-hidden size={18} />
              </a>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted">
          © {year} {profile.name}. Built with React, TypeScript and Tailwind CSS.
        </p>
      </div>
    </footer>
  )
}
