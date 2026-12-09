import { MotionConfig } from 'framer-motion'
import { projects, profile } from './data/portfolio'
import { Link, useDocumentMeta, useRouter } from './router'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import Archive from './components/Archive'
import Coursework from './components/Coursework'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectPage from './components/ProjectPage'

const HOME_TITLE = `${profile.name} — ${profile.role}`
const HOME_DESCRIPTION =
  'Computer Science student and software developer in Warsaw. Full-stack web and mobile, interactive game systems in UEFN/Verse, and cloud infrastructure.'

function Home() {
  useDocumentMeta(HOME_TITLE, HOME_DESCRIPTION)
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

function NotFound() {
  useDocumentMeta(`Not found — ${profile.name}`, 'This page does not exist.')
  return (
    <main className="grid min-h-[70vh] place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-xs tracking-[0.2em] text-jade-500 uppercase">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-bone-100">
          That page does not exist
        </h1>
        <Link
          to="/"
          className="mt-7 inline-block rounded-md bg-bone-100 px-5 py-2.5 text-sm font-medium text-ink-950 transition-colors hover:bg-white"
        >
          Back to the portfolio
        </Link>
      </div>
    </main>
  )
}

export default function App() {
  const { path } = useRouter()

  const projectMatch = path.match(/^\/projects\/([a-z0-9-]+)\/?$/)
  const project = projectMatch ? projects.find((p) => p.id === projectMatch[1]) : undefined

  let page: React.ReactNode
  if (path === '/') page = <Home />
  else if (project) page = <ProjectPage key={project.id} project={project} />
  else page = <NotFound />

  return (
    // `reducedMotion="user"` drops the movement for anyone who asked their
    // system for less of it; the fades stay.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-bone-100 focus:px-4 focus:py-2 focus:text-sm focus:text-ink-950"
      >
        Skip to content
      </a>

      <Nav />
      <div id="main">{page}</div>
      <Footer />
    </MotionConfig>
  )
}
