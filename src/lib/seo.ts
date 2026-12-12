import type { ProjectMeta } from "../data/projects";

export const SITE_NAME = "Jakub Sterczewski";

/**
 * Where the site lives, without a trailing slash.
 *
 * Needed because three things only work with absolute URLs: `og:image` (every
 * scraper ignores a relative one, which is why a pasted link used to unfurl
 * with no picture), `canonical`, and the sitemap. Hard-coded rather than
 * derived from the request, since the prerender runs with no request at all.
 */
export const SITE_URL = "https://jakubsterczewski.pl";

/** Turns a site-root path into the absolute URL a crawler needs. */
export const absolute = (path: string) => `${SITE_URL}${path}`;

/** Fallback preview image for projects that ship no screenshot of their own. */
const FALLBACK_IMAGE = "/thumbs/LYOAIZwsDiQ.jpg";

/**
 * Shared by the app and `scripts/prerender.mjs`, so a crawler and a visitor
 * never see different metadata.
 */
export function projectMeta(project: ProjectMeta) {
  return {
    title: `${project.title} - ${SITE_NAME}`,
    description: `${project.hook} Built with ${project.stack.slice(0, 4).join(", ")}.`,
    // Absolute, because this ends up in og:image and scrapers discard a
    // relative one rather than resolving it.
    image: absolute(project.images?.[0] ?? FALLBACK_IMAGE),
  };
}
