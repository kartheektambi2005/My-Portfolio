import { motion } from 'motion/react'
import { LuArrowRight, LuDownload, LuMail, LuMapPin } from 'react-icons/lu'
import { profile } from '../../data/profile'
import type { Role, RoleId } from '../../data/roles'
import { MagneticButton } from '../ui/MagneticButton'
import { TextReveal } from '../ui/TextReveal'
import { HeroBackground } from './HeroBackground'
import { Portrait } from './Portrait'
import { RoleSwitcher } from './RoleSwitcher'
import { TypingQuote } from './TypingQuote'

interface HeroProps {
  role: Role
  onSelectRole: (id: RoleId) => void
}

export function Hero({ role, onSelectRole }: HeroProps) {
  return (
    <section id="top" aria-labelledby="hero-name" className="relative isolate overflow-hidden">
      <HeroBackground />

      {/* Landing-page layout: one centered column, portrait first. */}
      <div className="section flex min-h-svh flex-col items-center justify-center gap-5 pb-12 pt-24 text-center md:gap-6">
        <div className="w-28 md:w-40">
          <Portrait />
        </div>

        <div>
          <p className="mb-2 flex items-center justify-center gap-2 text-sm text-muted">
            <LuMapPin aria-hidden size={16} /> {profile.location}
          </p>
          <h1
            id="hero-name"
            className="font-display text-[2rem] font-semibold leading-[1.05] tracking-tight text-balance sm:text-display"
          >
            {profile.name}
            <span className="text-accent">.</span>
          </h1>
        </div>

        <RoleSwitcher activeId={role.id} onSelect={onSelectRole} />

        <div aria-live="polite" className="flex max-w-3xl flex-col items-center gap-3">
          <TextReveal
            key={role.id}
            text={role.headline}
            className="font-display text-xl font-medium leading-snug text-balance sm:text-3xl"
          />
          <motion.p
            key={`${role.id}-intro`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="max-w-xl text-base text-muted sm:text-lg"
          >
            {role.intro}
          </motion.p>
        </div>

        <TypingQuote />

        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <MagneticButton href="#projects">
            View Projects <LuArrowRight aria-hidden size={18} />
          </MagneticButton>
          <MagneticButton href={role.resume} download="Kartheek-Tambi-Resume.pdf" variant="ghost">
            <LuDownload aria-hidden size={18} /> Download Resume
          </MagneticButton>
          <MagneticButton href="#contact" variant="ghost">
            <LuMail aria-hidden size={18} /> Contact
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
