import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import { routes } from './routes'

// `BASE_URL` lets the site live in a subdirectory (set `base` in
// vite.config.ts) without any route knowing about it.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

const container = document.getElementById('root')!

// Empty in `npm run dev`, which serves index.html as written and never runs
// scripts/prerender.mjs. There is nothing to hydrate and nothing on screen,
// so React has to build the page and must do it now.
const prerendered = container.childElementCount > 0

let started = false

function start() {
  if (started) return
  started = true

  const app = (
    <StrictMode>
      <RouterProvider router={createBrowserRouter(routes, { basename })} />
    </StrictMode>
  )

  // hydrateRoot adopts the prerendered markup; createRoot would throw it away
  // and rebuild from scratch, which is the delay prerendering exists to
  // remove. With no markup to adopt, createRoot is the honest call.
  if (prerendered) hydrateRoot(container, app)
  else createRoot(container).render(app)
}

/**
 * Hydration starts once the fonts are in -- or after a second, or at the
 * visitor's first interaction, whichever comes first.
 *
 * The hero's copy under the headline animates in through Framer the moment
 * React has hydrated (see Hero.tsx). A web font landing in the middle of that
 * would relayout and repaint the text while it moves, so the fonts go first.
 * Inter is preloaded and is usually already there by the time this runs, in
 * which case this costs nothing.
 *
 * The cap is there so a slow font cannot hold the page hostage: past it, the
 * animation runs anyway and the font swaps in whenever it arrives. Any
 * interaction starts hydration at once, because the parts that genuinely
 * need React -- the mobile menu, the lightbox, the contact form -- all sit
 * behind one.
 */
const FONT_WAIT_CAP_MS = 1000

if (!prerendered) {
  start()
} else {
  document.fonts.ready.then(start)
  window.setTimeout(start, FONT_WAIT_CAP_MS)

  for (const event of ['pointerdown', 'keydown', 'wheel'] as const) {
    window.addEventListener(event, start, { once: true, passive: true })
  }
}
