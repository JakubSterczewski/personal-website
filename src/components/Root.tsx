import { MotionConfig } from 'framer-motion'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import Nav from './Nav'
import Footer from './Footer'

/**
 * Layout route: everything every page shares. The page itself renders into
 * `<Outlet />`, so the bar and the footer are mounted once and survive
 * navigation instead of being torn down with the route.
 */
export default function Root() {
  return (
    // `reducedMotion="user"` drops the movement for anyone who asked their
    // system for less of it; the fades stay.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-bone-100 focus:px-4 focus:py-2 focus:text-sm focus:text-ink-950"
      >
        Skip to content
      </a>

      <Nav />
      <div id="main">
        <Outlet />
      </div>
      <Footer />

      {/* Restores the scroll position on back/forward, scrolls to the top on a
          new navigation, and to the element named by the hash when there is
          one. The custom router this replaced did only the last of the three. */}
      <ScrollRestoration />
    </MotionConfig>
  )
}
