import type { ComponentType } from 'react'
import type { RouteObject } from 'react-router-dom'
import { projects } from './index'

/**
 * One route per project, each pointing at that project's own page.tsx. The
 * glob keeps this list in step with the folders on disk, and the router loads
 * a page only when that project is opened, so a long write-up costs nothing
 * until someone asks for it.
 */
const pages = import.meta.glob<{ default: ComponentType }>('./*/page.tsx')

export const projectRoutes: RouteObject[] = projects.flatMap((project) => {
  const load = pages[`./${project.id}/page.tsx`]
  if (!load) return []
  return [{ path: `projects/${project.id}`, lazy: async () => ({ Component: (await load()).default }) }]
})
