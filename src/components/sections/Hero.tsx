// Straight from Framer, not through lib/motion: these entrances are meant to
// wait for hydration, which is the one thing that wrapper exists to avoid.
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "../../data/portfolio";
import { Link } from "react-router-dom";
import InteractiveGrid from "../InteractiveGrid";
import TechIcon from "../TechIcon";

const MARKS = [
  "React",
  "TypeScript",
  "React Native",
  "Next.js",
  "UEFN / Verse",
  "Java",
  "C++",
  "PostgreSQL",
  "Terraform",
  "Figma",
];

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The entrance for the copy under the headline, run by Framer once React has
 * hydrated.
 *
 * The headline and the line above it are on screen from the first paint and
 * never move: they are the page's largest element, so LCP lands as soon as
 * the HTML does. Everything below waits, invisible, for hydration -- by then
 * the page has parsed, the fonts are in and the bundle has run, so the
 * animation has the main thread to itself on even a slow phone. Starting it
 * during the load is what made it stutter.
 *
 * `transform` as a string rather than Framer's `y`: Framer can hand a whole
 * transform to the Web Animations API, which runs it on the compositor; an
 * individual `y` it animates from JavaScript, frame by frame.
 *
 * The price of the string: `<MotionConfig reducedMotion="user">` only knows to
 * drop Framer's own `x`/`y`, so `calm` drops the movement here by hand. The
 * fade stays, as it does everywhere else on the site.
 *
 * `data-hero-enter` is for the <noscript> rule in index.html: without
 * JavaScript, nothing would ever lift the initial `opacity: 0`.
 */
function rise(
  distance: number,
  delay: number,
  duration: number,
  calm: boolean | null,
) {
  return {
    "data-hero-enter": "",
    initial: { opacity: 0, transform: `translateY(${distance}px)` },
    animate: { opacity: 1, transform: "translateY(0px)" },
    transition: {
      duration,
      delay,
      ease,
      ...(calm && { transform: { duration: 0 } }),
    },
  };
}

export default function Hero() {
  const calm = useReducedMotion();

  // The accent word is coloured in place; if it ever stops matching the
  // headline, the sentence still renders whole.
  const parts = profile.headline.split(profile.headlineAccent);
  const matched = parts.length === 2;
  const [before, after] = matched ? parts : [profile.headline, ""];

  return (
    // Nearly a full viewport, so the first screen is the hero alone and the
    // next section only peeks in under the fold.
    <section
      id="top"
      className="relative flex min-h-[86.5svh] flex-col justify-center overflow-hidden px-6 pt-24 pb-12 text-center md:px-10 md:pt-28 md:pb-14"
    >
      <InteractiveGrid />

      {/* Jade wash behind the headline - the same accent the cards carry.
          A blur samples an area proportional to the square of its radius, so
          110px over a surface this size is among the most expensive things
          the first paint has to do. Phones get 48px: the same glow, softer
          edges, a fraction of the work. */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-[26rem] w-[46rem] max-w-[90vw] -translate-x-1/2 -translate-y-[60%] rounded-full bg-jade-500/10 blur-[48px] md:blur-[110px]"
      />

      <div className="relative mx-auto w-full max-w-7xl">
        <p className="font-mono text-xs tracking-[0.2em] text-bone-600 uppercase">
          {profile.role} <span className="text-jade-500">·</span>{" "}
          {profile.location}
        </p>

        {/* `text-balance` keeps the two lines roughly even instead of leaving
            one orphaned word on the second row. */}
        <h1
          className="mx-auto mt-4 max-w-5xl text-[2.9rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-bone-100 sm:text-6xl lg:text-[4.75rem] xl:text-[5.6rem]"
        >
          {before}
          {matched && (
            <span className="text-jade-400">{profile.headlineAccent}</span>
          )}
          {after}
        </h1>

        <motion.p
          {...rise(14, 0, 0.6, calm)}
          className="mx-auto mt-6 max-w-3xl text-[15px] leading-relaxed text-bone-500 md:text-[17px]"
        >
          {profile.intro}
        </motion.p>

        <motion.div
          {...rise(14, 0.08, 0.6, calm)}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          {/* No arrows here: both of these scroll down the page, and the labels
              already say where to. */}
          <Link
            to="/#work"
            className="inline-flex items-center rounded-md bg-bone-100 px-5 py-2.5 text-sm font-medium text-ink-950 transition-colors hover:bg-white"
          >
            View work
          </Link>
          <Link
            to="/#contact"
            // The frosted fill is a desktop-only flourish: see the chips below.
            className="inline-flex items-center rounded-md border border-white/12 bg-ink-950/70 px-5 py-2.5 text-sm font-medium text-bone-100 transition-colors md:bg-ink-950/40 md:backdrop-blur-sm hover:border-white/25 hover:bg-white/[0.05]"
          >
            Start a conversation
          </Link>
        </motion.div>

        <motion.ul
          {...rise(10, 0.2, 0.7, calm)}
          className="mt-11 flex flex-wrap items-center justify-center gap-2"
        >
          {MARKS.map((m) => (
            <li
              key={m}
              // Ten of these, each its own backdrop-filter pass, all in the
              // first screen. On a phone they sit on a near-solid background
              // where the blur is invisible anyway, so below `md` they get a
              // slightly more opaque fill instead and the paint gets cheap.
              className="flex items-center gap-2 rounded-lg border border-white/8 bg-ink-900/90 px-3 py-2 transition-colors md:bg-ink-900/70 md:backdrop-blur-sm hover:border-white/18 hover:bg-ink-850"
            >
              <span className="text-bone-300">
                <TechIcon name={m} size={14} />
              </span>
              <span className="font-mono text-[11.5px] tracking-tight text-bone-500">
                {m}
              </span>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
