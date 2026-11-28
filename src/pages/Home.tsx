import { Hero } from '../components/hero/Hero'
import { Cursor } from '../components/layout/Cursor'
import { Footer } from '../components/layout/Footer'
import { Header } from '../components/layout/Header'
import { Loader } from '../components/layout/Loader'
import { Marquee } from '../components/layout/Marquee'
import { ScrollProgress } from '../components/layout/ScrollProgress'
import { SkipLink } from '../components/layout/SkipLink'
import { About } from '../components/sections/About'
import { Contact } from '../components/sections/Contact'
import { Education } from '../components/sections/Education'
import { Projects } from '../components/sections/Projects'
import { Skills } from '../components/sections/Skills'
import { useRole } from '../hooks/useRole'
import { useSmoothScroll } from '../hooks/useSmoothScroll'

export function Home() {
  const { role, selectRole } = useRole()
  useSmoothScroll()

  return (
    <>
      <Loader />
      <ScrollProgress />
      <Cursor />
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero role={role} onSelectRole={selectRole} />
        <About />
        <Skills role={role} />
        <Projects role={role} />
        <Education />
        <Marquee />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
