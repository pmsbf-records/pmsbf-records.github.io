import { Container, PageHeader, Stat } from '../components/Layout'
import { ButtonLink } from '../components/Button'
import { ABOUT, IMAGES, SITE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function About() {
  useDocumentTitle('About')
  return (
    <Container>
      <PageHeader eyebrow={`${SITE.city} · since ${SITE.since}`} title={ABOUT.title} lead={ABOUT.lead} />

      <figure className="overflow-hidden rounded-[var(--radius-xl)]">
        <img src={IMAGES.crowd} alt="A crowd with their hands up in a small, hazy venue lit by one spotlight" loading="lazy" className="aspect-[16/9] w-full object-cover" />
      </figure>

      <section aria-labelledby="story" className="mt-16 grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <h2 id="story" className="font-display text-[1.9rem] leading-tight font-semibold lg:text-[2.4rem]">
          The story
        </h2>
        <div className="flex max-w-2xl flex-col gap-5">
          {ABOUT.story.map((p, i) => (
            <p key={p} className={i === 0 ? 'text-[1.15rem] leading-relaxed' : 'text-[1rem] leading-relaxed text-muted'}>
              {p}
            </p>
          ))}
        </div>
      </section>

      <dl className="mt-16 grid gap-10 border-y border-line py-12 sm:grid-cols-2 lg:grid-cols-4">
        {ABOUT.numbers.map((n) => (
          <div key={n.label}>
            <dt className="sr-only">{n.label}</dt>
            <dd>
              <Stat value={n.value} label={n.label} />
            </dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="how" className="mt-20">
        <h2 id="how" className="font-display text-[2rem] font-semibold sm:text-[2.6rem]">
          {ABOUT.howTitle}
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {ABOUT.how.map((h, i) => (
            <li key={h.title} className="rounded-[var(--radius-lg)] bg-surface p-7">
              <p className="text-[0.85rem] font-medium text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-3 text-[1.2rem] font-semibold tracking-[-0.015em]">{h.title}</h3>
              <p className="mt-2 text-[0.975rem] leading-relaxed text-muted">{h.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="money" className="mt-20 grid items-start gap-8 rounded-[var(--radius-xl)] bg-ink p-8 text-white sm:p-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="on-ink">
          <h2 id="money" className="font-display text-[1.9rem] leading-tight font-semibold sm:text-[2.5rem]">
            {ABOUT.moneyTitle}
          </h2>
          <p className="mt-3 text-[1rem] leading-relaxed text-on-ink-muted">{ABOUT.moneyBody}</p>
        </div>
        <div className="on-ink flex flex-col gap-3 rounded-[var(--radius-lg)] bg-white/[0.06] p-6">
          <h3 className="text-[1.05rem] font-semibold">{ABOUT.contactTitle}</h3>
          <p className="text-[0.95rem] text-on-ink-muted">{ABOUT.contactBody}</p>
          <a href={`mailto:${SITE.email}`} className="rounded-[4px] text-[1.05rem] font-medium underline underline-offset-4">
            {SITE.email}
          </a>
        </div>
      </section>

      <section aria-labelledby="about-demos" className="mt-20 flex flex-col items-start gap-4 border-t border-line pt-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="about-demos" className="font-display text-[1.9rem] leading-tight font-semibold sm:text-[2.4rem]">
            {ABOUT.demosTitle}
          </h2>
          <p className="mt-3 max-w-xl text-[1rem] text-muted">{ABOUT.demosBody}</p>
        </div>
        <ButtonLink to="/demos" size="lg" className="shrink-0">
          {ABOUT.demosCta}
        </ButtonLink>
      </section>
    </Container>
  )
}
