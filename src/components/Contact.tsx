import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
} from 'lucide-react'
import { profile, WEB3FORMS_ACCESS_KEY } from '../data/portfolio'
import { Reveal, Section, SectionHeader } from './primitives'

type State = 'idle' | 'sending' | 'sent' | 'error'
type Errors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>

/** Deliberately loose: one @, something either side, a dot in the domain. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(data: FormData): Errors {
  const value = (key: string) => String(data.get(key) ?? '').trim()
  const errors: Errors = {}

  if (!value('name')) errors.name = 'Tell me who you are.'

  const email = value('email')
  if (!email) errors.email = 'I need an address to reply to.'
  else if (!EMAIL.test(email)) errors.email = 'That is not a valid email address.'

  if (!value('subject')) errors.subject = 'One line on what this is about.'

  const message = value('message')
  if (!message) errors.message = 'The message is empty.'
  else if (message.length < 10) errors.message = 'A sentence or two, please.'

  return errors
}

/** One line under a field, in and out with the same easing as the rest. */
function FieldError({ message }: { message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden text-[12px] text-red-400"
        >
          <span className="mt-1.5 block">{message}</span>
        </motion.p>
      )}
    </AnimatePresence>
  )
}

/** Outcome banner below the submit row. */
function Notice({ tone, children }: { tone: 'ok' | 'bad' | 'muted'; children: React.ReactNode }) {
  const skin =
    tone === 'ok'
      ? 'border-jade-500/30 bg-jade-500/8 text-bone-200'
      : tone === 'bad'
        ? 'border-red-500/30 bg-red-500/8 text-bone-200'
        : 'border-white/8 bg-white/[0.02] text-bone-500'

  return (
    <motion.div
      initial={{ opacity: 0, y: -6, height: 0 }}
      animate={{ opacity: 1, y: 0, height: 'auto' }}
      exit={{ opacity: 0, y: -6, height: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden"
    >
      <div
        className={`mt-5 flex items-start gap-2.5 rounded-lg border px-4 py-3 text-[13px] leading-relaxed ${skin}`}
      >
        {children}
      </div>
    </motion.div>
  )
}

/** Trailing arrow that marks a row as a link out, same move as elsewhere. */
function OpensExternally() {
  return (
    <ArrowUpRight
      size={14}
      className="ml-auto shrink-0 text-bone-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bone-100"
    />
  )
}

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
  const [state, setState] = useState<State>('idle')
  const [errors, setErrors] = useState<Errors>({})

  // A real key is a UUID; treat a placeholder, a blank or a stray env value as unset.
  const key = WEB3FORMS_ACCESS_KEY.trim()
  const configured = key.length > 20 && !key.startsWith('PASTE-')

  // The visitor-facing notice stays generic; the reason belongs in the dev console.
  useEffect(() => {
    if (!configured && import.meta.env.DEV) {
      console.warn(
        '[contact] VITE_WEB3FORMS_ACCESS_KEY is not set — the form falls back to the email address. Add it to .env.local and restart the dev server.',
      )
    }
  }, [configured])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    // Nothing is cleared on a failure — the fields keep whatever was typed.
    const found = validate(data)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      setState('idle')
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus()
      return
    }

    // Without a key there is nowhere to post — say so rather than sit silent.
    if (!configured) {
      setState('error')
      return
    }

    setState('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      if (!res.ok) throw new Error(String(res.status))
      setState('sent')
      form.reset()
    } catch {
      setState('error')
    }
  }

  /** Clears a field's error as soon as it is edited, never adds one mid-typing. */
  function clearError(key: keyof Errors) {
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev))
  }

  const field =
    'w-full rounded-lg border bg-ink-900 px-3.5 py-2.5 text-[14px] text-bone-100 placeholder:text-bone-600 transition-colors focus:outline-none'
  const fieldClass = (invalid?: string) =>
    `${field} ${invalid ? 'border-red-500/70 focus:border-red-400' : 'border-white/8 focus:border-jade-600'}`
  const labelClass = 'mb-2 block font-mono text-[11px] tracking-wide text-bone-600 uppercase'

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
        <Reveal>
          <CopyEmail />

          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-lg border border-white/8 bg-ink-850 px-4 py-3.5 transition-colors hover:border-white/18"
            >
              <Github size={15} className="shrink-0 text-bone-500" />
              <span className="font-mono text-[13px] text-bone-300">JakubSterczewski</span>
              <OpensExternally />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 rounded-lg border border-white/8 bg-ink-850 px-4 py-3.5 transition-colors hover:border-white/18"
            >
              <Linkedin size={15} className="shrink-0 text-bone-500" />
              <span className="font-mono text-[13px] text-bone-300">in/jakubsterczewski</span>
              <OpensExternally />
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
        </Reveal>

        {/* Form — one block, so no field moves under a cursor already on it. */}
        <Reveal delay={0.08}>
          <form
            onSubmit={onSubmit}
            noValidate
            className="rounded-xl border border-white/8 bg-ink-850 p-6 sm:p-7"
          >
          {/* Web3Forms routes the submission to your inbox — no backend involved. */}
          <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
          {/* Honeypot: bots fill it, humans never see it. */}
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} />

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className={labelClass}>Name</span>
              <input
                name="name"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                onChange={() => clearError('name')}
                className={fieldClass(errors.name)}
                placeholder="Your name"
              />
              <FieldError message={errors.name} />
            </label>
            <label className="block">
              <span className={labelClass}>Email</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                onChange={() => clearError('email')}
                className={fieldClass(errors.email)}
                placeholder="you@company.com"
              />
              <FieldError message={errors.email} />
            </label>
          </div>

          <label className="mt-4 block">
            <span className={labelClass}>Subject</span>
            <input
              name="subject"
              aria-invalid={Boolean(errors.subject)}
              onChange={() => clearError('subject')}
              className={fieldClass(errors.subject)}
              placeholder="What this is about"
            />
            <FieldError message={errors.subject} />
          </label>

          <label className="mt-4 block">
            <span className={labelClass}>Message</span>
            <textarea
              name="message"
              rows={5}
              aria-invalid={Boolean(errors.message)}
              onChange={() => clearError('message')}
              className={`${fieldClass(errors.message)} resize-y`}
              placeholder="The role, the project, or whatever brought you here."
            />
            <FieldError message={errors.message} />
          </label>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={state === 'sending'}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-bone-100 px-5 py-3 text-[14px] font-medium text-ink-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-55 sm:w-auto"
            >
              {state === 'sending' ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  Send message
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </>
              )}
            </button>

            <p className="font-mono text-[11.5px] text-bone-600">Usually replies within 24 hours</p>
          </div>

          <AnimatePresence initial={false}>
            {state === 'sent' && (
              <Notice key="sent" tone="ok">
                <Check size={15} className="mt-px shrink-0 text-jade-400" />
                <span>
                  Message sent — thanks. I'll reply to the address you gave, usually within a day.
                </span>
              </Notice>
            )}

            {state === 'error' && (
              <Notice key="error" tone="bad">
                <AlertCircle size={15} className="mt-px shrink-0 text-red-400" />
                <span>
                  Sending failed, and nothing you typed was lost. Try again, or email me at{' '}
                  <a
                    className="underline decoration-white/25 underline-offset-2"
                    href={`mailto:${profile.email}`}
                  >
                    {profile.email}
                  </a>
                  .
                </span>
              </Notice>
            )}

            {!configured && state === 'idle' && (
              <Notice key="unconfigured" tone="muted">
                <AlertCircle size={15} className="mt-px shrink-0 text-bone-600" />
                <span>
                  This form is not live yet — the quickest way to reach me is{' '}
                  <a
                    className="underline decoration-white/25 underline-offset-2"
                    href={`mailto:${profile.email}`}
                  >
                    {profile.email}
                  </a>
                  .
                </span>
              </Notice>
            )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
