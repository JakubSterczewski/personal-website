import { Suspense } from 'react'
import { useParams } from 'react-router-dom'
import { projects, type Project } from '../../data/portfolio'
import { useDocumentMeta } from '../../lib/meta'
import { projectBodies } from '../../projects'
import NotFound from '../NotFound'
import { DefaultBody } from './body'
import ProjectLayout from './ProjectLayout'

/** Holds the page's height while a lazily loaded write-up arrives. */
function BodyFallback() {
  return <div aria-hidden className="h-40" />
}

function ProjectView({ project }: { project: Project }) {
  useDocumentMeta(
    `${project.title} — Jakub Sterczewski`,
    `${project.hook} Built with ${project.stack.slice(0, 4).join(', ')}.`,
  )

  const Body = projectBodies[project.id]

  return (
    <ProjectLayout project={project}>
      {Body ? (
        <Suspense fallback={<BodyFallback />}>
          <Body project={project} />
        </Suspense>
      ) : (
        <DefaultBody project={project} />
      )}
    </ProjectLayout>
  )
}

/**
 * /projects/:id — resolves the id against the data file. An id that is not in
 * it is a 404 rather than an empty page, which is also what a stale link from
 * a renamed project hits.
 */
export default function ProjectRoute() {
  const { id } = useParams()
  const project = projects.find((p) => p.id === id)

  if (!project) return <NotFound />
  // Keyed so switching projects remounts the page state (open lightbox, scroll
  // position inside the gallery) instead of carrying it across.
  return <ProjectView key={project.id} project={project} />
}
