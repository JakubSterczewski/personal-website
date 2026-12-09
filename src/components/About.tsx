import { Award, GraduationCap, Languages as LanguagesIcon } from 'lucide-react'
import { certifications, education, interests, languages, skillGroups } from '../data/portfolio'
import { Reveal, SECTION_RHYTHM, Section, SectionHeader, Tag } from './primitives'

function Card({
  title,
  icon: Icon,
  children,
  className = '',
}: {
  title: string
  icon?: typeof Award
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={`rounded-xl border border-white/8 bg-ink-850 p-6 ${className}`}>
      <h3 className="mb-5 flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-bone-600 uppercase">
        {Icon && <Icon size={13} className="text-jade-500" />}
        {title}
      </h3>
      {children}
    </div>
  )
}

export default function About() {
  return (
    <Section id="about" className="border-t border-white/8" padding={SECTION_RHYTHM}>
      <SectionHeader
        title="Skills, education and certifications"
        lead="No percentage bars. What I use regularly, where I studied, and what I have formally certified."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Skills — spans two columns on wide screens */}
        <Reveal className="lg:col-span-2">
          <Card title="Technologies" className="h-full">
            <div className="space-y-6">
              {skillGroups.map((g) => (
                <div key={g.label}>
                  <p className="mb-3 text-[13px] font-medium text-bone-300">{g.label}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <Tag key={s} name={s} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>

        <div className="grid gap-4">
          <Reveal delay={0.05}>
            <Card title="Education" icon={GraduationCap}>
              <ol className="space-y-5">
                {education.map((e) => (
                  <li key={e.school} className="border-l border-white/10 pl-4">
                    <p className="font-mono text-[11px] text-jade-500">{e.period}</p>
                    <p className="mt-1.5 text-[14px] leading-snug font-medium text-bone-100">
                      {e.school}
                    </p>
                    <p className="mt-1 text-[13px] text-bone-500">
                      {e.detail} · {e.city}
                    </p>
                  </li>
                ))}
              </ol>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card title="Languages" icon={LanguagesIcon}>
              <ul className="space-y-2.5">
                {languages.map((l) => (
                  <li key={l.name} className="flex items-baseline justify-between gap-4">
                    <span className="text-[14px] text-bone-300">{l.name}</span>
                    <span className="font-mono text-[11px] text-bone-500">{l.level}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-white/8 pt-4 text-[13px] leading-relaxed text-bone-600">
                Outside work: {interests.join(', ').toLowerCase()}.
              </p>
            </Card>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.15} className="mt-4 block">
        <Card title="Certifications" icon={Award}>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c) => (
              <li
                key={c.name}
                className="flex items-baseline gap-3 border-b border-white/6 pb-3 last:border-0"
              >
                <span className="shrink-0 font-mono text-[11px] whitespace-nowrap text-bone-600">
                  {c.date}
                </span>
                <span className="text-[13.5px] leading-snug text-bone-300">{c.name}</span>
              </li>
            ))}
          </ul>
        </Card>
      </Reveal>
    </Section>
  )
}
