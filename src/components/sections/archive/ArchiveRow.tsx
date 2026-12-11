import { motion } from "../../../lib/motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Link } from "react-router-dom";
import type { ProjectMeta } from "../../../data/projects";
import { formatPeriodShort } from "../../../lib/period";
import { EASE, ICON_BUTTON } from "../../primitives";

/** Live pill with a pulsing dot - the only badge an archive card carries. */
export function LiveDot() {
  return (
    <span className="relative flex h-1.5 w-1.5">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-jade-400 opacity-70" />
      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-jade-400" />
    </span>
  );
}

/**
 * Archive card: same copy structure as a featured card, one size down.
 *
 * The whole card links to the project page through an overlay anchor, so the
 * repo and live-site links can sit inside it as real anchors of their own
 * rather than being nested inside another `<a>`.
 */
export default function ArchiveRow({
  project,
  reveal,
  index,
}: {
  project: ProjectMeta;
  /** First paint: rise into view on scroll. Swaps: fade only, nothing moves. */
  reveal: boolean;
  index: number;
}) {
  const { github, live } = project.links;

  const motionProps = reveal
    ? {
        initial: { opacity: 0, y: 14 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.45, delay: (index % 3) * 0.06, ease: EASE },
      }
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.22, ease: EASE },
      };

  return (
    <motion.div {...motionProps} className="group relative h-full">
      <div className="flex h-full flex-col rounded-lg border border-white/8 bg-ink-850/60 p-5 transition-colors duration-300 group-hover:border-white/18 group-hover:bg-ink-850">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-[15px] font-medium tracking-tight text-bone-100">
            {project.title}
          </h3>
          <span className="shrink-0 font-mono text-[11px] whitespace-nowrap text-bone-600">
            {formatPeriodShort(project)}
          </span>
        </div>

        <p className="mt-2 text-[13.5px] leading-relaxed text-bone-500">
          {project.hook}
        </p>

        <p className="mt-3.5 font-mono text-[10.5px] leading-relaxed tracking-tight text-bone-600">
          {project.stack.slice(0, 5).join(" · ")}
        </p>

        {/* The pt here is the gap above the rule; the inner pt matches it below,
            so the rule always sits centred between the stack and the footer. */}
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-3 border-t border-white/8 pt-5">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-bone-300 transition-colors group-hover:text-jade-400">
              View project
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>

            {(github || live) && (
              <div className="relative z-10 flex items-center gap-2">
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} - source code on GitHub`}
                    className={`${ICON_BUTTON} grid h-7 w-7 text-bone-500`}
                  >
                    <Github size={15} />
                  </a>
                )}
                {live && (
                  <a
                    href={live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-jade-500/25 bg-jade-500/10 px-2.5 py-1 font-mono text-[10.5px] text-jade-300 transition-colors hover:border-jade-500/45 hover:bg-jade-500/15"
                  >
                    <LiveDot />
                    Live site
                    <ArrowUpRight size={11} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Covering link - under the action anchors above, over everything else. */}
      <Link
        to={`/projects/${project.id}`}
        aria-label={project.title}
        className="absolute inset-0 rounded-lg focus-visible:ring-2 focus-visible:ring-jade-400/60 focus-visible:outline-none"
      >
        <span className="sr-only">{project.title}</span>
      </Link>
    </motion.div>
  );
}
