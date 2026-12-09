import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio'
import { Link } from '../router'
import InteractiveGrid from './InteractiveGrid'
import TechIcon from './TechIcon'

const MARKS = [
  'React',
  'TypeScript',
  'React Native',
  'Next.js',
  'UEFN / Verse',
  'Java',
  'C++',
  'PostgreSQL',
  'Terraform',
  'Figma',
]

const ease = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  return (
    // Nearly a full viewport, so the first screen is the hero alone and the
    // next section only peeks in under the fold.
    <section
      id="top"
      className="relative flex min-h-[86.5svh] flex-col justify-center overflow-hidden px-6 pt-24 pb-12 text-center md:px-10 md:pt-28 md:pb-14"
    >
      <InteractiveGrid />

      <div className="relative mx-auto w-full max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="font-mono text-xs tracking-[0.2em] text-bone-600 uppercase"
        >
          {profile.role} · {profile.location}
        </motion.p>

        {/* `text-balance` keeps the two lines roughly even instead of leaving
            one orphaned word on the second row. */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease }}
          className="mx-auto mt-4 max-w-5xl text-[2.9rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-bone-100 sm:text-6xl lg:text-[4.75rem] xl:text-[5.6rem]"
        >
          {profile.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease }}
          className="mx-auto mt-6 max-w-3xl text-[15px] leading-relaxed text-bone-500 md:text-[17px]"
        >
          {profile.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.38, ease }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            to="/#work"
            className="group inline-flex items-center gap-2 rounded-md bg-bone-100 px-5 py-2.5 text-sm font-medium text-ink-950 transition-colors hover:bg-white"
          >
            View work
            <ArrowDown size={15} className="transition-transform group-hover:translate-y-0.5" />
          </Link>
          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 rounded-md border border-white/12 bg-ink-950/40 px-5 py-2.5 text-sm font-medium text-bone-100 backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-white/[0.05]"
          >
            Start a conversation
            <ArrowUpRight size={15} />
          </Link>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease }}
          className="mt-11 flex flex-wrap items-center justify-center gap-2"
        >
          {MARKS.map((m) => (
            <li
              key={m}
              className="flex items-center gap-2 rounded-lg border border-white/8 bg-ink-900/70 px-3 py-2 backdrop-blur-sm transition-colors hover:border-white/18 hover:bg-ink-850"
            >
              <span className="text-bone-300">
                <TechIcon name={m} size={14} />
              </span>
              <span className="font-mono text-[11.5px] tracking-tight text-bone-500">{m}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
