import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ProjectMeta } from '../../data/projects'
import { adjacentProjects } from '../../pages/projects'
import TechIcon from '../TechIcon'

function PagerLink({ project, direction }: { project: ProjectMeta; direction: 'previous' | 'next' }) {
  const next = direction === 'next'
  const Arrow = next ? ArrowRight : ArrowLeft
  const icon = <TechIcon name={project.stack[0]} size={13} />

  return (
    <Link
      to={`/projects/${project.id}`}
      className={`group rounded-xl border border-white/8 bg-ink-850 p-5 transition-colors hover:border-white/18 ${
        next ? 'text-right sm:col-start-2' : ''
      }`}
    >
      <span
        className={`flex items-center gap-1.5 font-mono text-[11px] text-bone-600 ${
          next ? 'justify-end' : ''
        }`}
      >
        {!next && <Arrow size={12} />}
        {next ? 'Next' : 'Previous'}
        {next && <Arrow size={12} />}
      </span>
      <span
        className={`mt-2 flex items-center gap-2 text-[15px] font-medium text-bone-100 ${
          next ? 'justify-end' : ''
        }`}
      >
        {!next && icon}
        {project.title}
        {next && icon}
      </span>
    </Link>
  )
}

/** Neighbouring projects, in the order they appear on the home page. */
export default function ProjectPager({ id }: { id: string }) {
  const { previous, next } = adjacentProjects(id)

  return (
    <nav className="mt-16 grid gap-4 border-t border-white/8 pt-8 sm:grid-cols-2">
      {previous ? <PagerLink project={previous} direction="previous" /> : <span />}
      {next && <PagerLink project={next} direction="next" />}
    </nav>
  )
}
