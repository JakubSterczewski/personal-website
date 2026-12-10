import { profile } from '../../data/portfolio'
import { useDocumentMeta } from '../../lib/meta'
import Hero from './Hero'
import Work from './Work'
import Archive from './Archive'
import Coursework from './Coursework'
import About from './About'
import Contact from './Contact'

const TITLE = `${profile.name} — ${profile.role}`
const DESCRIPTION =
  'Computer Science student and software developer in Warsaw. Full-stack web and mobile, interactive game systems in UEFN/Verse, and cloud infrastructure.'

export default function Home() {
  useDocumentMeta(TITLE, DESCRIPTION)
  return (
    <main>
      <Hero />
      <Work />
      <Archive />
      <Coursework />
      <About />
      <Contact />
    </main>
  )
}
