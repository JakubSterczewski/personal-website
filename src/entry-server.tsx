import { renderToString } from 'react-dom/server'
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from 'react-router-dom'
import { routes } from './routes'
import { projects } from './pages/projects/index'
import { absolute, projectMeta, SITE_NAME, SITE_URL } from './lib/seo'

// Re-exported so scripts/prerender.mjs has one import for everything it
// needs, and no second copy of the site address to keep in step.
export { SITE_URL }

/**
 * The build-time half of the app. Vite bundles this separately
 * (`vite build --ssr`) and scripts/prerender.mjs calls it once per route to
 * get real HTML for the body, so a visitor sees the page before any
 * JavaScript has loaded.
 *
 * Entrance animations settle instead of playing here -- see lib/motion.ts for
 * why that is not optional.
 */

export type Page = {
  url: string
  file: string
  meta: { title: string; description: string; image: string } | null
  /** Left out of sitemap.xml -- the 404 page is not a destination. */
  listed: boolean
}

/** Every route worth writing to disk, with the head tags it needs. */
export const pages: Page[] = [
  {
    url: '/',
    file: 'index.html',
    // The home page keeps whatever index.html already declares; only the body
    // is filled in.
    meta: null,
    listed: true,
  },
  ...projects.map((project) => ({
    url: `/projects/${project.id}`,
    file: `projects/${project.id}/index.html`,
    meta: projectMeta(project),
    listed: true,
  })),
  {
    // Matches the catch-all route, so this renders NotFound. nginx serves it
    // for anything that is not a real file, with a 404 status -- which is why
    // there is no SPA fallback any more: every route the app has is
    // prerendered, so anything else genuinely does not exist.
    url: '/404',
    file: '404.html',
    meta: {
      title: `Page not found - ${SITE_NAME}`,
      description: 'That page does not exist.',
      image: absolute('/thumbs/LYOAIZwsDiQ.jpg'),
    },
    listed: false,
  },
]

export async function render(url: string): Promise<string> {
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(`http://prerender${url}`))

  if (context instanceof Response) {
    throw new Error(`${url} redirected during prerender; routes should be static`)
  }

  const router = createStaticRouter(routes, context)

  // `hydrate={false}` keeps the router from emitting a script tag of loader
  // data. There are no loaders -- every page is compiled-in data.
  return renderToString(
    <StaticRouterProvider router={router} context={context} hydrate={false} />,
  )
}
