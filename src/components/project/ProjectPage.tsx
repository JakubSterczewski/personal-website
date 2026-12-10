import type { ReactNode } from 'react'
import type { ProjectMeta } from '../../data/projects'
import { useDocumentMeta } from '../../lib/meta'
import { projectMeta } from '../../lib/seo'
import ProjectHeader from './ProjectHeader'
import ProjectPager from './ProjectPager'
import ProjectShowcase from './ProjectShowcase'

/**
 * The frame every project page spreads its metadata into. The write-up comes
 * in as `children`, so a page says whatever it needs to in plain JSX instead
 * of this file growing a field for every shape a description might take.
 */
export default function ProjectPage({ children, ...project }: ProjectMeta & { children: ReactNode }) {
  const meta = projectMeta(project)
  useDocumentMeta(meta.title, meta.description)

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
