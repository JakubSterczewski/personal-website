import { motion } from "../../lib/motion";
import { Link } from 'react-router-dom'
import { EASE } from '../primitives'
import SocialLinks from './SocialLinks'

/**
 * The sheet under the bar on small screens. No backdrop-filter anywhere in
 * here: animating opacity on top of the bar's own blur is what made it flicker.
 */
export default function MobileMenu({
  links,
  onNavigate,
}: {
  links: { to: string; label: string }[]
  onNavigate: () => void
}) {
  return (
    <>
      <motion.button
        type="button"
        aria-hidden
        tabIndex={-1}
        onClick={onNavigate}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: 'linear' }}
        className="fixed inset-0 top-16 -z-10 cursor-default bg-ink-950/55 md:hidden"
      />

      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2, ease: EASE }}
        style={{ willChange: 'transform, opacity' }}
        className="px-4 pb-4 md:hidden"
      >
        <div className="overflow-hidden rounded-xl border border-white/10 bg-ink-850 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)]">
          <div className="p-1.5">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={onNavigate}
                className="block rounded-lg px-3.5 py-3 text-sm text-bone-300 transition-colors hover:bg-white/5 hover:text-bone-100"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 border-t border-white/8 p-3 sm:hidden">
            <SocialLinks
              size={15}
              labelled
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] py-2.5 text-[13px] text-bone-300 transition-colors hover:border-white/20 hover:text-bone-100"
            />
          </div>
        </div>
      </motion.div>
    </>
  )
}
