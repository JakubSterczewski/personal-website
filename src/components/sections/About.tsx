import { Award, GraduationCap, Layers } from "lucide-react";
import { certifications, education, skillGroups } from "../../data/portfolio";
import {
  Panel,
  Reveal,
  SECTION_RHYTHM,
  Section,
  SectionHeader,
  Tag,
} from "../primitives";

/**
 * The stack on the left, the paper trail on the right. Languages and the full
 * certificate list belong in the CV - this page is the portfolio.
 */
export default function About() {
  return (
    <Section
      id="about"
      className="border-t border-white/8"
      padding={SECTION_RHYTHM}
    >
      <SectionHeader
        title="Core stack and background"
        lead="Technical stack, academic background, and industry certifications."
      />

      <div className="grid items-start gap-4 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <Panel
            level={3}
            title="Technologies"
            icon={<Layers size={13} className="text-jade-500" />}
            className="h-full"
          >
            <div className="space-y-6">
              {skillGroups.map((g) => (
                <div key={g.label}>
                  <p className="mb-3 text-[13px] font-medium text-bone-300">
                    {g.label}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <Tag key={s} name={s} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </Reveal>

        <div className="grid gap-4">
          <Reveal delay={0.05}>
            <Panel
              level={3}
              title="Education"
              icon={<GraduationCap size={13} className="text-jade-500" />}
            >
              <ol className="space-y-5">
                {education.map((e) => (
                  <li key={e.school} className="border-l border-white/10 pl-4">
                    <p className="font-mono text-[11px] text-jade-500">
                      {e.period}
                    </p>
                    <p className="mt-1.5 text-[14px] leading-snug font-medium text-bone-100">
                      {e.school}
                    </p>
                    <p className="mt-1 text-[13px] text-bone-500">
                      {e.detail} · {e.city}
                    </p>
                  </li>
                ))}
              </ol>
            </Panel>
          </Reveal>

          <Reveal delay={0.1}>
            <Panel
              level={3}
              title="Certifications"
              icon={<Award size={13} className="text-jade-500" />}
            >
              <ul>
                {certifications.map((c) => (
                  <li
                    key={c.name}
                    className="flex items-baseline gap-4 border-b border-white/6 py-3.5 first:pt-0 last:border-0 last:pb-0"
                  >
                    <span className="w-16 shrink-0 font-mono text-[11px] whitespace-nowrap text-bone-600">
                      {c.date}
                    </span>
                    <span className="text-[13.5px] leading-snug text-bone-300">
                      {c.name}
                    </span>
                  </li>
                ))}
              </ul>
            </Panel>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
