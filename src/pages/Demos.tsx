import { CircleCheck } from 'lucide-react'
import { useState } from 'react'

import { Button } from '../components/Button'
import { FormError, Input, Textarea } from '../components/Field'
import { Container, PageHeader } from '../components/Layout'
import { DEMOS, SITE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const URLISH = /^(https?:\/\/|www\.)\S+\.\S+$/i

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent'; ref: string } | { kind: 'error'; message: string }

export function Demos() {
  useDocumentTitle('Send a demo')
  const [form, setForm] = useState({ name: '', email: '', artist: '', link: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Enter your name.'
    if (!EMAIL.test(form.email.trim())) next.email = 'Enter an email address we can reply to.'
    if (!form.artist.trim()) next.artist = 'Enter the name you release under.'
    if (!URLISH.test(form.link.trim())) next.link = 'Paste a link that starts with https:// and plays without a login.'
    setErrors(next)
    if (Object.keys(next).length) return
    setStatus({ kind: 'sending' })
    try {
      const res = await fetch('/api/demos', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(form) })
      const body = (await res.json().catch(() => ({}))) as { ref?: string; error?: string; field?: string }
      if (!res.ok) {
        if (body.field) setErrors({ [body.field]: body.error ?? 'Check this field.' })
        return setStatus({ kind: 'error', message: body.error ?? 'Something went wrong. Please try again.' })
      }
      setStatus({ kind: 'sent', ref: body.ref ?? '' })
    } catch {
      setStatus({ kind: 'error', message: `We could not reach the server. Email it to ${SITE.demosEmail} instead.` })
    }
  }

  return (
    <Container>
      <PageHeader title={DEMOS.title} lead={DEMOS.lead} />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <section aria-labelledby="guidance" className="rounded-[var(--radius-lg)] bg-surface p-6 sm:p-8">
          <h2 id="guidance" className="text-[1.05rem] font-semibold">
            What we listen for
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {DEMOS.guidance.map((g) => (
              <li key={g} className="flex gap-2.5 text-[0.95rem] leading-relaxed text-muted">
                <span aria-hidden className="mt-2 size-[6px] shrink-0 bg-ink" />
                {g}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-line pt-4 text-[0.9rem] text-muted">
            Prefer email? Send it to{' '}
            <a href={`mailto:${SITE.demosEmail}`} className="rounded-[4px] font-medium text-ink underline underline-offset-4">
              {SITE.demosEmail}
            </a>
            .
          </p>
        </section>

        {status.kind === 'sent' ? (
          <div role="status" className="flex flex-col items-start justify-center rounded-[var(--radius-lg)] bg-surface p-8">
            <CircleCheck aria-hidden className="size-8 text-success" />
            <p className="mt-4 text-[1.35rem] font-semibold">{DEMOS.sent}</p>
            <p className="mt-2 max-w-sm text-[0.975rem] leading-relaxed text-muted">{DEMOS.sentBody}</p>
            <p className="mt-3 text-[0.9rem] text-muted">Reference {status.ref}</p>
            <Button variant="secondary" className="mt-6" onClick={() => (setStatus({ kind: 'idle' }), setForm({ name: '', email: '', artist: '', link: '', message: '' }))}>
              Send another
            </Button>
          </div>
        ) : (
          <form noValidate onSubmit={submit} className="grid gap-4 rounded-[var(--radius-lg)] bg-surface p-6 sm:grid-cols-2 sm:p-8">
            {status.kind === 'error' && (
              <div className="sm:col-span-2">
                <FormError>{status.message}</FormError>
              </div>
            )}
            <Input label="Your name" autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} />
            <Input label="Email" type="email" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} />
            <Input label="Artist or project name" className="sm:col-span-2" value={form.artist} onChange={set('artist')} error={errors.artist} />
            <Input label="Link to your tracks" className="sm:col-span-2" hint="SoundCloud, Bandcamp, Drive or a private player link." value={form.link} onChange={set('link')} error={errors.link} placeholder="https://" />
            <Textarea label="Anything we should know?" optional className="sm:col-span-2" value={form.message} onChange={set('message')} maxLength={2000} />
            <div className="flex flex-col gap-3 sm:col-span-2">
              <Button type="submit" size="lg" loading={status.kind === 'sending'} className="self-start">
                Send the demo
              </Button>
              <p className="text-[0.85rem] text-muted">{DEMOS.note}</p>
            </div>
          </form>
        )}
      </div>
    </Container>
  )
}
