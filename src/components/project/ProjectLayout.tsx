import type { ReactNode } from 'react'
import type { Project } from '../../data/portfolio'
import ProjectHeader from './ProjectHeader'
import ProjectPager from './ProjectPager'
import ProjectShowcase from './ProjectShowcase'

/**
 * The frame every project page shares. The write-up goes in as `children`, so
 * a page can say whatever it needs to without this file growing a field for it.
 *
 * It takes the whole `project` record rather than a dozen separate props,
 * because that record is already the single source of truth the cards, the
 * meta tags and `scripts/prerender.mjs` read from.
 */
export default function ProjectLayout({
  project,
  children,
}: {
  project: Project
  children: ReactNode
}) {
  return (
    <article className="px-6 pt-28 pb-24 md:px-10 md:pt-32">
      <div className="mx-auto w-full max-w-7xl">
        <ProjectHeader project={project} />
        <ProjectShowcase project={project} />

        {/* Full width, so a write-up can bring its own diagrams and tables
            without fighting a sidebar for room. */}
        <div className="mt-12 grid gap-5">{children}</div>

        <ProjectPager id={project.id} />
      </div>
    </article>
  )
}
