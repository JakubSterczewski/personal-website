import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { ProjectBodyProps } from '../components/project/body'

/**
 * Projects whose write-up lives in a file of its own; anything not listed
 * renders `DefaultBody` from the data file. Lazy, so a write-up only reaches
 * the browser when that project is opened.
 */
export const projectBodies: Record<
  string,
  LazyExoticComponent<ComponentType<ProjectBodyProps>>
> = {
  'video-generator': lazy(() => import('./video-generator')),
  'policy-checker': lazy(() => import('./policy-checker')),
}
