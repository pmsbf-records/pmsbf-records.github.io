import { SearchX } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Accordion } from '../components/Accordion'
import { Button, ButtonLink } from '../components/Button'
import { Chip } from '../components/Chip'
import { SearchField } from '../components/Field'
import { Container, EmptyState, PageHeader } from '../components/Layout'
import { FAQ, SITE, USAGE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Faq() {
  useDocumentTitle('Using our music')
  const [q, setQ] = useState('')
  const [topic, setTopic] = useState('All')
  const items = useMemo(() => {
    const s = q.trim().toLowerCase()
    return FAQ.filter((f) => (topic === 'All' || f.topic === topic) && (!s || (f.q + ' ' + f.a).toLowerCase().includes(s)))
  }, [q, topic])

  return (
    <Container>
      <PageHeader eyebrow="Free, with a nod" title={USAGE.title} lead={USAGE.lead} />
      <section aria-labelledby="faq-title" className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <div>
          <h2 id="faq-title" className="font-display text-[2rem] font-semibold">
            Questions
          </h2>
          <div className="mt-5 flex flex-wrap gap-2 lg:flex-col lg:items-start" role="group" aria-label="Topics">
            {USAGE.topics.map((t) => (
              <Chip key={t} selected={topic === t} onClick={() => setTopic(t)}>
                {t}
              </Chip>
            ))}
          </div>
        </div>
        <div>
          <SearchField label={USAGE.searchLabel} value={q} onChange={setQ} />
          <p aria-live="polite" className="mt-4 mb-2 text-[0.9rem] text-muted">
            {items.length} {items.length === 1 ? 'answer' : 'answers'}
          </p>
          {items.length ? (
            <Accordion key={topic + q} items={items.map((f) => ({ id: f.q, title: f.q, body: f.a, meta: f.topic }))} defaultOpen={q ? [items[0].q] : []} />
          ) : (
            <EmptyState icon={<SearchX className="size-5" />} title={USAGE.empty} body="Try another word, or pick a different topic." action={<Button variant="secondary" onClick={() => (setQ(''), setTopic('All'))}>Show all answers</Button>} />
          )}
          <div className="mt-10 rounded-[var(--radius-lg)] bg-surface p-6">
            <p className="text-[1.05rem] font-semibold">Still unsure?</p>
            <p className="mt-1.5 text-[0.95rem] text-muted">
              A person answers every email at{' '}
              <a href={`mailto:${SITE.email}`} className="rounded-[4px] font-medium text-ink underline underline-offset-4">
                {SITE.email}
              </a>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <ButtonLink to="/demos" variant="secondary">
                Send a demo
              </ButtonLink>
              <ButtonLink to="/about" variant="ghost">
                About the label
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </Container>
  )
}
