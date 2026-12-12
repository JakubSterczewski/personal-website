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
 * In production, hydration waits for the entrance animation -- or for the
 * visitor, whichever comes first.
 *
 * The hero's animation is pure CSS and needs no JavaScript. Hydration parses
 * and executes the whole bundle and saturates the main thread for a moment.
 * Run both at once, which is the default, and a phone drops frames through
 * the one animation anybody sees.
 *
 * Nothing is lost by waiting, *as long as there is a page to look at*. Until
 * React attaches, the prerendered HTML is readable and scrollable, and its
 * links are real anchors to pages that are themselves prerendered. The parts
 * that genuinely need React -- the mobile menu, the lightbox, the contact
 * form -- all sit behind an interaction, and any interaction starts hydration
 * at once.
 *
 * `wheel` is in the list because desktop scrolling fires no pointer event,
 * and the sections below the fold wait on React to reveal them.
 */
// The last of the hero's entrances, the tech chips, ends at 0.5s + 0.7s.
const CASCADE_ENDS_MS = 1300

// Someone who asked for less motion has no animation to protect: the
// reduced-motion rule in index.css collapses it.
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (!prerendered || calm) {
  start()
} else {
  const timer = window.setTimeout(start, CASCADE_ENDS_MS)

  for (const event of ['pointerdown', 'keydown', 'wheel'] as const) {
    window.addEventListener(
      event,
      () => {
        window.clearTimeout(timer)
        start()
      },
      { once: true, passive: true },
    )
  }
}
