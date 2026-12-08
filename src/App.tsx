import { useState } from 'react'
import type { Project } from './data/portfolio'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import Archive from './components/Archive'
import Coursework from './components/Coursework'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectModal from './components/ProjectModal'

export default function App() {
  const [active, setActive] = useState<Project | null>(null)

  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-bone-100 focus:px-4 focus:py-2 focus:text-sm focus:text-ink-950"
      >
        Skip to content
      </a>

      <Nav />
      <main>
        <Hero />
        <Work onOpen={setActive} />
        <Archive onOpen={setActive} />
        <Coursework />
        <About />
        <Contact />
      </main>
      <Footer />

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </>
  )
}
