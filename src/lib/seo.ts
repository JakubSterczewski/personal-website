import type { Project } from '../data/portfolio'

export const SITE_NAME = 'Jakub Sterczewski'

/** Fallback preview image for projects that ship no screenshot of their own. */
const FALLBACK_IMAGE = '/thumbs/LYOAIZwsDiQ.jpg'

/**
 * Shared by the app and `scripts/prerender.mjs`, so a crawler and a visitor
 * never see different metadata.
 */
export function projectMeta(project: Project) {
  return {
    title: `${project.title} — ${SITE_NAME}`,
    description: `${project.hook} Built with ${project.stack.slice(0, 4).join(', ')}.`,
    image: project.image ?? FALLBACK_IMAGE,
  }
}
