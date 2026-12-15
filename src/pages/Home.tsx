import { ArrowLeft, ArrowRight, AudioLines, Heart, Music, SlidersHorizontal } from 'lucide-react'
import { motion } from 'motion/react'
import { useRef } from 'react'

import { ButtonLink, IconButton } from '../components/Button'
import { Container, SectionHeading, Square, Stat } from '../components/Layout'
import { ReleaseCard } from '../components/ReleaseCard'
import { TrackRow } from '../components/TrackRow'
import { HERO, HOME, IMAGES, TRACKS } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const ICONS = { music: Music, sliders: SlidersHorizontal, heart: Heart }
const rise = (d: number) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] as const } })

export function Home() {
  useDocumentTitle()
  const rail = useRef<HTMLUListElement>(null)
  const newest = [...TRACKS].sort((a, b) => b.added.localeCompare(a.added))
  // One release per artist for the rail, newest first.
  const latest = newest.filter((t, i) => newest.findIndex((x) => x.artist === t.artist) === i).slice(0, 6)
  const queue = latest.map((t) => t.id)
  const out = newest.slice(0, 6)
  const outQueue = out.map((t) => t.id)
  const scroll = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * (rail.current.clientWidth * 0.8), behavior: 'smooth' })

  return (
    <>
      <section aria-labelledby="hero-title" className="px-4 pt-[150px] text-center sm:pt-[174px]">
        <motion.p {...rise(0)} className="mb-5 text-[0.9rem] font-medium tracking-[0.08em] text-muted uppercase">
          PMSBF Records · Sheffield · est. 2019
        </motion.p>
        <motion.h1 id="hero-title" {...rise(0.04)} className="font-display mx-auto text-[2.5rem] leading-[1.02] font-[650] sm:text-[4.8rem] lg:text-[5.4rem] lg:leading-[0.97]">
          {HERO.line1}
          <br />
          {HERO.line2a}
          <em className="font-[650] italic">{HERO.line2b}</em>
        </motion.h1>
        <motion.ul {...rise(0.08)} className="mx-auto mt-7 flex flex-col items-center gap-x-5 gap-y-2 text-[1rem] text-ink sm:mt-[34px] md:flex-row md:flex-wrap md:justify-center lg:text-[1.125rem]">
          {HERO.points.map((p, i) => (
            <li key={p} className="flex items-center gap-5">
              {i > 0 && (
                <span className="hidden md:inline-flex">
                  <Square />
                </span>
              )}
              {p}
            </li>
          ))}
        </motion.ul>
        <motion.div {...rise(0.16)} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <ButtonLink to="/music" size="lg" className="w-full max-w-xs sm:w-auto">
            {HERO.primary}
          </ButtonLink>
          <ButtonLink to="/roster" variant="secondary" size="lg" className="w-full max-w-xs sm:w-auto">
            {HERO.secondary}
          </ButtonLink>
        </motion.div>
        <motion.p {...rise(0.2)} className="mt-[18px] text-[0.95rem] text-muted">
          {HERO.note}
        </motion.p>
      </section>

      <section aria-labelledby="rail-title" className="mt-[82px]">
        <h2 id="rail-title" className="sr-only">
          {HOME.railTitle}
        </h2>
        <motion.ul ref={rail} {...rise(0.24)} className="no-scrollbar flex snap-x snap-mandatory scroll-px-2 gap-2 overflow-x-auto px-2" tabIndex={-1}>
          {latest.map((t) => (
            <ReleaseCard key={t.id} track={t} queue={queue} />
          ))}
        </motion.ul>
        <Container wide className="mt-6 flex items-center justify-between gap-4">
          <p className="max-w-md text-[0.85rem] text-muted">{HOME.railNote}</p>
          <div className="flex gap-2">
            <IconButton aria-label="Scroll releases left" tone="soft" onClick={() => scroll(-1)}>
              <ArrowLeft aria-hidden className="size-[18px]" />
            </IconButton>
            <IconButton aria-label="Scroll releases right" tone="soft" onClick={() => scroll(1)}>
              <ArrowRight aria-hidden className="size-[18px]" />
            </IconButton>
          </div>
        </Container>
      </section>

      <Container className="mt-28">
        <section aria-labelledby="latest">
          <SectionHeading id="latest" title={HOME.latestTitle} lead={HOME.latestLead} action={<ButtonLink to="/music" variant="secondary" icon={<AudioLines className="size-4" />}>{HOME.browseAll}</ButtonLink>} />
          <ul className="mt-8 flex flex-col gap-1">
            {out.map((t, i) => (
              <TrackRow key={t.id} track={t} queue={outQueue} index={i + 1} />
            ))}
          </ul>
        </section>

        <section aria-labelledby="why" className="mt-32">
          <SectionHeading id="why" title={HOME.whyTitle} />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {HOME.why.map((o) => {
              const Icon = ICONS[o.icon as keyof typeof ICONS]
              return (
                <li key={o.title} className="rounded-[var(--radius-lg)] bg-surface p-7">
                  <span className="round grid size-12 place-items-center rounded-full bg-page">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="mt-6 text-[1.25rem] font-semibold tracking-[-0.015em]">{o.title}</h3>
                  <p className="mt-2 text-[0.975rem] leading-relaxed text-muted">{o.body}</p>
                </li>
              )
            })}
          </ul>
          <dl className="mt-16 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
            {HOME.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <Stat value={s.value} label={s.label} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="band" className="mt-32 grid items-center gap-10 overflow-hidden rounded-[var(--radius-xl)] bg-ink text-white md:grid-cols-2">
          <div className="on-ink p-8 sm:p-12">
            <p className="text-[0.95rem] font-medium text-on-ink-muted">{HOME.bandEyebrow}</p>
            <h2 id="band" className="font-display mt-3 text-[2.2rem] leading-[1.06] font-semibold sm:text-[3rem]">
              {HOME.bandTitle}
            </h2>
            <p className="mt-4 text-[1rem] leading-relaxed text-on-ink-muted">{HOME.bandBody}</p>
            <ul className="mt-6 flex flex-col gap-2.5">
              {HOME.bandPoints.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[0.975rem]">
                  <span aria-hidden className="mt-2 block size-[7px] shrink-0 bg-white" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/about" variant="inverse">
                {HOME.bandLink}
              </ButtonLink>
              <ButtonLink to="/faq" variant="ghost" className="text-white hover:bg-white/10">
                Using our music
              </ButtonLink>
            </div>
          </div>
          <img src={IMAGES.manifesto} alt="A wall of hand-stencilled gig posters above a shelf of second-hand tapes" loading="lazy" className="h-full min-h-72 w-full object-cover" />
        </section>

        <section aria-labelledby="cta" className="mt-32 text-center">
          <h2 id="cta" className="font-display text-[2.4rem] leading-[1.05] font-semibold sm:text-[3.6rem]">
            {HOME.ctaTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[1.05rem] text-muted">{HOME.ctaBody}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink to="/demos" size="lg">
              {HOME.ctaPrimary}
            </ButtonLink>
            <ButtonLink to="/music" variant="secondary" size="lg">
              {HOME.ctaSecondary}
            </ButtonLink>
          </div>
        </section>
      </Container>
    </>
  )
}
