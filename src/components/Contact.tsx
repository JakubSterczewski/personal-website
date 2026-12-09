import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, Github, Linkedin, Loader2, Mail, Send } from 'lucide-react'
import { profile, WEB3FORMS_ACCESS_KEY } from '../data/portfolio'
import { Section, SectionHeader } from './primitives'

type Intent = 'hiring' | 'freelance'
type State = 'idle' | 'sending' | 'sent' | 'error'

const INTENTS: { key: Intent; label: string; hint: string }[] = [
  {
    key: 'hiring',
    label: 'Hiring',
    hint: 'Role, internship or team you are building — tell me what you are looking for.',
  },
  {
    key: 'freelance',
    label: 'Project enquiry',
    hint: 'Website, mobile app or UEFN map — what you need built, and roughly when.',
  },
]

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email)
          setCopied(true)
          setTimeout(() => setCopied(false), 1800)
        } catch {
          window.location.href = `mailto:${profile.email}`
        }
      }}
      className="group flex w-full items-center justify-between gap-4 rounded-lg border border-white/8 bg-ink-850 px-4 py-3.5 text-left transition-colors hover:border-white/18"
    >
      <span className="flex min-w-0 items-center gap-3">
        <Mail size={15} className="shrink-0 text-jade-500" />
        <span className="truncate font-mono text-[13px] text-bone-300">{profile.email}</span>
      </span>
      <span className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-bone-600 group-hover:text-bone-300">
        {copied ? <Check size={13} className="text-jade-400" /> : <Copy size={13} />}
        {copied ? 'Copied' : 'Copy'}
      </span>
    </button>
  )
}

export default function Contact() {
  const [intent, setIntent] = useState<Intent>('hiring')
  const [state, setState] = useState<State>('idle')

  const configured = !WEB3FORMS_ACCESS_KEY.startsWith('PASTE-')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!configured) return
    const form = e.currentTarget
    setState('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (!res.ok) throw new Error(String(res.status))
      setState('sent')
      form.reset()
    } catch {
      setState('error')
    }
  }

  const field =
    'w-full rounded-lg border border-white/8 bg-ink-900 px-3.5 py-2.5 text-[14px] text-bone-100 placeholder:text-bone-600 transition-colors focus:border-jade-600 focus:outline-none'

  return (
    <Section
      id="contact"
      className="border-t border-white/8"
      padding="pt-16 pb-24 lg:pt-20 lg:pb-28"
    >
      <SectionHeader
        title="Let's talk"
        lead="I am open to engineering roles and to freelance web, mobile and UEFN work. Either way, the fastest route is the form or a direct email."
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-14">
        {/* Direct channels */}
        <div>
          <CopyEmail />

          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-lg border border-white/8 bg-ink-850 px-4 py-3.5 transition-colors hover:border-white/18"
            >
              <Github size={15} className="shrink-0 text-bone-500" />
              <span className="font-mono text-[13px] text-bone-300">JakubSterczewski</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-lg border border-white/8 bg-ink-850 px-4 py-3.5 transition-colors hover:border-white/18"
            >
              <Linkedin size={15} className="shrink-0 text-bone-500" />
              <span className="font-mono text-[13px] text-bone-300">in/jakubsterczewski</span>
            </a>
          </div>

          <dl className="mt-8 space-y-4 border-t border-white/8 pt-6 text-[13.5px]">
            <div className="flex justify-between gap-4">
              <dt className="text-bone-600">Based in</dt>
              <dd className="text-bone-300">{profile.location}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-bone-600">Working in</dt>
              <dd className="text-right text-bone-300">Polish · English</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-bone-600">Open to</dt>
              <dd className="text-right text-bone-300">Employment · Freelance</dd>
            </div>
          </dl>
        </div>

        {/* Form */}
        <form
          onSubmit={onSubmit}
          className="rounded-xl border border-white/8 bg-ink-850 p-6 sm:p-7"
        >
          {/* Web3Forms routes the submission to your inbox — no backend involved. */}
          <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
          <input
            type="hidden"
            name="subject"
            value={
              intent === 'hiring'
                ? 'Portfolio — hiring enquiry'
                : 'Portfolio — freelance project enquiry'
            }
          />
          <input type="hidden" name="intent" value={intent} />
          {/* Honeypot: bots fill it, humans never see it. */}
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} />

          <div className="flex gap-1 rounded-lg border border-white/8 bg-ink-900 p-1">
            {INTENTS.map((o) => {
              const active = intent === o.key
              return (
                <button
                  key={o.key}
                  type="button"
                  onClick={() => setIntent(o.key)}
                  className={`relative flex-1 rounded-md px-3 py-2 text-[13px] font-medium transition-colors ${
                    active ? 'text-ink-950' : 'text-bone-500 hover:text-bone-100'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="intent-pill"
                      className="absolute inset-0 rounded-md bg-bone-100"
                      transition={{ type: 'spring', stiffness: 440, damping: 38 }}
                    />
                  )}
                  <span className="relative">{o.label}</span>
                </button>
              )
            })}
          </div>

          <p className="mt-3 text-[12.5px] leading-relaxed text-bone-600">
            {INTENTS.find((o) => o.key === intent)!.hint}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block font-mono text-[11px] tracking-wide text-bone-600 uppercase">
                Name
              </span>
              <input
                name="name"
                required
                autoComplete="name"
                className={field}
                placeholder="Your name"
              />
            </label>
            <label className="block">
              <span className="mb-2 block font-mono text-[11px] tracking-wide text-bone-600 uppercase">
                Email
              </span>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                className={field}
                placeholder="you@company.com"
              />
            </label>
          </div>

          <label className="mt-4 block">
            <span className="mb-2 block font-mono text-[11px] tracking-wide text-bone-600 uppercase">
              Message
            </span>
            <textarea
              name="message"
              required
              rows={5}
              className={`${field} resize-y`}
              placeholder={
                intent === 'hiring'
                  ? 'The role, the team, and what you need from the person filling it.'
                  : 'What you want built, the rough scope, and your timeline.'
              }
            />
          </label>

          <button
            type="submit"
            disabled={state === 'sending' || state === 'sent' || !configured}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-bone-100 px-5 py-3 text-[14px] font-medium text-ink-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-55 sm:w-auto"
          >
            {state === 'sending' && <Loader2 size={15} className="animate-spin" />}
            {state === 'sent' && <Check size={15} />}
            {(state === 'idle' || state === 'error') && <Send size={15} />}
            {state === 'sending' ? 'Sending…' : state === 'sent' ? 'Message sent' : 'Send message'}
          </button>

          {!configured && (
            <p className="mt-4 font-mono text-[11.5px] leading-relaxed text-bone-600">
              Set WEB3FORMS_ACCESS_KEY in src/data/portfolio.ts to activate this form. Until then,
              use the email above.
            </p>
          )}
          {state === 'sent' && (
            <p className="mt-4 text-[13px] text-jade-400">Thanks — I'll get back to you shortly.</p>
          )}
          {state === 'error' && (
            <p className="mt-4 text-[13px] text-bone-300">
              Something went wrong. Please email me directly at{' '}
              <a
                className="underline decoration-white/25 underline-offset-2"
                href={`mailto:${profile.email}`}
              >
                {profile.email}
              </a>
              .
            </p>
          )}
        </form>
      </div>
    </Section>
  )
}
