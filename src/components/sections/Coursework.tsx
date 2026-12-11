import { ArrowUpRight } from "lucide-react";
import { coursework, profile } from "../../data/portfolio";
import { Reveal, SECTION_RHYTHM, Section, SectionHeader } from "../primitives";
import TechIcon from "../TechIcon";

/** Hand-picked ceiling - past this the list reads as an index, not a portfolio. */
const MAX_TILES = 15;

/**
 * University coursework lives in its own organisation and in its own section.
 * It is listed for completeness - small assignments, honestly labelled, kept
 * apart from the project work above so neither misrepresents the other.
 */
export default function Coursework() {
  return (
    <Section
      id="coursework"
      className="border-t border-white/8"
      padding={SECTION_RHYTHM}
    >
      <SectionHeader
        title="University repositories"
        lead="Course assignments from my Computer Science degree at PJATK, each in its own public repository. Short exercises rather than products - included so the record is complete."
      />

      <div className="grid gap-px overflow-hidden rounded-xl border border-white/8 bg-white/8 sm:grid-cols-2 lg:grid-cols-3">
        {coursework.slice(0, MAX_TILES).map((c, i) => (
          <Reveal key={c.code} delay={Math.min(i, 6) * 0.03} className="h-full">
            <a
              href={c.url}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full items-center justify-between gap-4 bg-ink-850 p-5 transition-colors hover:bg-ink-800"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-white/8 bg-white/[0.03] text-bone-300">
                  <TechIcon name={c.language} size={15} />
                </span>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-sm font-medium text-bone-100">
                      {c.code}
                    </span>
                    <span className="font-mono text-[11px] text-jade-500">
                      {c.language}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-[13px] text-bone-500">
                    {c.name}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={15}
                className="shrink-0 text-bone-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bone-100"
              />
            </a>
          </Reveal>
        ))}
      </div>

      <a
        href={profile.githubUniversity}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-1.5 font-mono text-[12px] text-bone-500 transition-colors hover:text-bone-100"
      >
        github.com/JakubSterczewski-University
        <ArrowUpRight size={13} />
      </a>
    </Section>
  );
}
