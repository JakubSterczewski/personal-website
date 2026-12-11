import { renderToString } from 'react-dom/server'
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from 'react-router-dom'
import { routes } from './routes'
import { projects } from './pages/projects/index'
import { projectMeta } from './lib/seo'

/**
 * The build-time half of the app. Vite bundles this separately
 * (`vite build --ssr`) and scripts/prerender.mjs calls it once per route to
 * get real HTML for the body, so a visitor sees the page before any
 * JavaScript has loaded.
 *
 * Entrance animations settle instead of playing here -- see lib/motion.ts for
 * why that is not optional.
 */

/** Every route worth writing to disk, with the head tags it needs. */
export const pages = [
  {
    url: '/',
    file: 'index.html',
    // The home page keeps whatever index.html already declares; only the body
    // is filled in.
    meta: null as { title: string; description: string; image: string } | null,
  },
  ...projects.map((project) => ({
    url: `/projects/${project.id}`,
    file: `projects/${project.id}/index.html`,
    meta: projectMeta(project),
  })),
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
