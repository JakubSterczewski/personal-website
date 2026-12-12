import { motion as framer } from 'framer-motion'
import { createElement, forwardRef } from 'react'

/**
 * Framer Motion's `motion`, with one narrow change: an entrance animation
 * that runs on mount is handed to CSS for the first render instead.
 *
 * The pages are prerendered, so the text is painted before any JavaScript
 * arrives. Framer renders a component's `initial` state when it runs on the
 * server, and above the fold `initial` means `opacity: 0` -- which would give
 * the visitor a blank screen again, the exact thing prerendering fixes.
 *
 * So for those components the markup ships settled, carrying a class and the
 * timings as custom properties; `@keyframes enter` in index.css plays the
 * same fade and rise with no JavaScript at all. The animation now starts when
 * the pixels do, rather than a second later once the bundle has parsed.
 *
 * Scroll reveals (`whileInView`) are left completely alone. They are below
 * the fold by definition, nobody is looking at them during the first paint,
 * and Framer needs to own them so they trigger on the way down.
 *
 * After hydration `settled` flips and everything behaves as written: the
 * mobile menu, the lightbox, the contact form's notices and anything mounted
 * by client-side navigation animate through Framer as before.
 */

let settled = false

/** Called from `Root`'s mount effect, once hydration is done. */
export function allowEntranceAnimations() {
  settled = true
}

type Target = { opacity?: number; y?: number }
type Transition = { duration?: number; delay?: number }

/**
 * True for "fade in when I appear" -- an `initial` target paired with
 * `animate`. A `whileInView` component is excluded even though it also has
 * `initial`, because its reveal is a scroll event, not a mount.
 */
function isMountEntrance(props: Record<string, unknown>) {
  return (
    !settled &&
    props.whileInView === undefined &&
    props.animate !== undefined &&
    typeof props.initial === 'object' &&
    props.initial !== null
  )
}

/** The rise distances index.css has a literal `@keyframes enter-N` for. */
const RISES = [0, 6, 10, 14, 16, 20, 24]

/** The nearest rise index.css has keyframes for; see the note there on why
 * the distance cannot simply be passed in as a custom property. */
function keyframesFor(y: number) {
  // Every entrance on the first screen rises; a drop from above would need
  // keyframes of its own, so it settles for a plain fade rather than a rise.
  const distance = Math.max(y, 0)
  const nearest = RISES.reduce((best, rise) =>
    Math.abs(rise - distance) < Math.abs(best - distance) ? rise : best,
  )
  return `enter-${nearest}`
}

function asCssEntrance(props: Record<string, unknown>) {
  const initial = props.initial as Target
  const { duration = 0.5, delay = 0 } = (props.transition ?? {}) as Transition
  const className = [props.className, 'anim-enter'].filter(Boolean).join(' ')

  return {
    ...props,
    // Framer must not touch opacity or transform before the CSS animation
    // finishes, so it renders the settled state and stays out of the way.
    initial: false as const,
    className,
    style: {
      ...(props.style as object),
      '--enter-name': keyframesFor(initial.y ?? 0),
      '--enter-duration': `${duration}s`,
      '--enter-delay': `${delay}s`,
    },
  }
}

// One wrapper per tag, created on demand and reused. The decision is made at
// render time, so the same wrapper is correct before and after hydration.
const wrappers = new Map<string, unknown>()

export const motion = new Proxy(framer, {
  get(target, key) {
    const component = Reflect.get(target, key)
    if (typeof key !== 'string' || typeof component === 'undefined') return component

    let wrapper = wrappers.get(key)
    if (!wrapper) {
      wrapper = forwardRef(function Entrance(
        props: Record<string, unknown>,
        ref: unknown,
      ) {
        const resolved = isMountEntrance(props) ? asCssEntrance(props) : props
        return createElement(component as never, { ...resolved, ref })
      })
      wrappers.set(key, wrapper)
    }
    return wrapper
  },
}) as typeof framer
