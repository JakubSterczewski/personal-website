import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { ProjectBodyProps } from '../components/project/body'

/**
 * Projects whose write-up lives in a file of its own.
 *
 * A page listed here owns its body: it can bring tables, figures, diagrams, a
 * component written only for it, or any other markup, and it receives the
 * project record so it never has to restate metadata the data file already
 * holds. Anything not listed renders `DefaultBody` — the overview paragraph
 * and the highlight list from `portfolio.ts` — which is all a short project
 * needs.
 *
 * Each entry is `lazy`, so a write-up only reaches the browser when that
 * project is actually opened; the home page stays as light as it is today.
 */
export const projectBodies: Record<
  string,
  LazyExoticComponent<ComponentType<ProjectBodyProps>>
> = {
  'video-generator': lazy(() => import('./video-generator')),
  'policy-checker': lazy(() => import('./policy-checker')),
}
