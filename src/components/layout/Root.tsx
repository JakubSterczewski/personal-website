import { MotionConfig } from 'framer-motion'
import { useEffect } from 'react'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import { allowEntranceAnimations } from '../../lib/motion'
import Nav from './Nav'
import Footer from './Footer'

/** Layout route: the bar and the footer mount once and survive navigation. */
export default function Root() {
  // Effects run after hydration has finished, which is exactly when entrance
  // animations stop being harmful: from here on, anything that mounts is
  // genuinely new to the visitor rather than already on their screen.
  useEffect(allowEntranceAnimations, [])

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

      {/* Restores the scroll position on back/forward, tops on a new
          navigation, and the hash target when there is one. */}
      <ScrollRestoration />
    </MotionConfig>
  )
}
