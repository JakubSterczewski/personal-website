import type { ComponentType } from 'react'
import type { RouteObject } from 'react-router-dom'
import { projects } from './index'

/**
 * One route per project, each pointing at that project's own page.tsx. The
 * glob keeps this list in step with the folders on disk.
 *
 * Eager, not lazy. These pages are prerendered, so the server already emitted
 * the full write-up; a lazily loaded route would render nothing on the client
 * until its chunk arrived, and hydration would tear down the markup the
 * visitor is already reading. The whole set is about 20 kB -- less than a
 * single screenshot -- and bundling it also makes moving between projects
 * instant.
 */
const pages = import.meta.glob<{ default: ComponentType }>('./*/page.tsx', {
  eager: true,
})

export const projectRoutes: RouteObject[] = projects.flatMap((project) => {
  const page = pages[`./${project.id}/page.tsx`]
  if (!page) return []
  return [{ path: `projects/${project.id}`, Component: page.default }]
})
