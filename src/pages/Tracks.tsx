import { Heart, ListFilter, Play, SearchX, Shuffle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'

import { player } from '../audio/player'
import { Button } from '../components/Button'
import { Chip } from '../components/Chip'
import { SearchField, Select } from '../components/Field'
import { Container, EmptyState, PageHeader } from '../components/Layout'
import { Drawer } from '../components/Overlay'
import { TrackRow } from '../components/TrackRow'
import { BROWSE, GENRES, MOODS, TRACKS } from '../content'
import { activeCount, applyFilters, readFilters, writeFilters, type Filters } from '../lib/filters'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-line pt-5">
      <legend className="float-left mb-3 w-full text-[0.9rem] font-semibold">{title}</legend>
      <div className="clear-both flex flex-wrap gap-2">{children}</div>
    </fieldset>
  )
}

function FilterPanel({ f, set }: { f: Filters; set: (patch: Partial<Filters>) => void }) {
  const toggle = (key: 'genres' | 'moods', v: string) => set({ [key]: f[key].includes(v) ? f[key].filter((x) => x !== v) : [...f[key], v] })
  return (
    <div className="flex flex-col gap-5">
      <Group title="Genre">
        {GENRES.map((g) => (
          <Chip key={g} selected={f.genres.includes(g)} onClick={() => toggle('genres', g)}>
            {g}
          </Chip>
        ))}
      </Group>
      <Group title="Mood">
        {MOODS.map((m) => (
          <Chip key={m} selected={f.moods.includes(m)} onClick={() => toggle('moods', m)}>
            {m}
          </Chip>
        ))}
      </Group>
      <div className="flex flex-col gap-4 border-t border-line pt-5">
        <Select label="Tempo" value={f.tempo} onChange={(e) => set({ tempo: e.target.value })}>
          {BROWSE.tempos.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </Select>
        <Select label="Length" value={f.length} onChange={(e) => set({ length: e.target.value })}>
          {BROWSE.lengths.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </Select>
      </div>
    </div>
  )
}

export function Tracks() {
  useDocumentTitle('Catalogue')
  const [params, setParams] = useSearchParams()
  const { likes } = useStore()
  const [drawer, setDrawer] = useState(false)
  const f = readFilters(params)
  const set = (patch: Partial<Filters>) => setParams(writeFilters({ ...f, ...patch }), { replace: true, preventScrollReset: true })
  const results = useMemo(() => applyFilters(f, likes), [params, likes]) // eslint-disable-line react-hooks/exhaustive-deps
  const queue = results.map((t) => t.id)
  const count = activeCount(f)
  const clear = () => setParams(writeFilters({ ...readFilters(new URLSearchParams()), q: f.q, sort: f.sort }), { replace: true })

  return (
    <Container wide>
      <PageHeader title={BROWSE.title} lead={BROWSE.lead} />
      <div className="grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <aside aria-label="Filters" className="hidden lg:block">
          <div className="sticky top-28">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[1.05rem] font-semibold">Filters</h2>
              {count > 0 && (
                <button type="button" onClick={clear} className="inline-flex min-h-10 items-center rounded-[4px] text-[0.875rem] font-medium underline underline-offset-4">
                  Clear {count}
                </button>
              )}
            </div>
            <FilterPanel f={f} set={set} />
          </div>
        </aside>

        <section aria-labelledby="results-title">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <SearchField label={BROWSE.searchLabel} value={f.q} onChange={(q) => set({ q })} className="flex-1" />
            <div className="flex min-w-0 gap-2">
              <Button variant="secondary" className="shrink-0 lg:hidden" icon={<ListFilter className="size-4" />} onClick={() => setDrawer(true)}>
                Filters{count ? ` (${count})` : ''}
              </Button>
              <Chip selected={f.liked} onClick={() => set({ liked: !f.liked })} className="h-12 px-4 sm:px-5">
                {!f.liked && <Heart aria-hidden className="size-4" />}
                Liked
              </Chip>
              <Select label="Sort by" hideLabel value={f.sort} onChange={(e) => set({ sort: e.target.value })} className="min-w-0 flex-1 md:w-52 md:flex-none">
                {BROWSE.sorts.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <h2 id="results-title" aria-live="polite" className="text-[0.95rem] text-muted">
              <span className="font-semibold text-ink">{results.length}</span> of {TRACKS.length} releases
            </h2>
            {results.length > 0 && (
              <div className="flex gap-2">
                <Button size="sm" icon={<Play className="size-4" fill="currentColor" />} onClick={() => void player.play(queue[0], { queue, at: 0 })}>
                  Play all
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  icon={<Shuffle className="size-4" />}
                  onClick={() => {
                    const q = [...queue].sort(() => Math.random() - 0.5)
                    void player.play(q[0], { queue: q, at: 0 })
                  }}
                >
                  Shuffle
                </Button>
              </div>
            )}
          </div>

          {results.length ? (
            <ul className="mt-3 flex flex-col gap-1">
              {results.map((t) => (
                <TrackRow key={t.id} track={t} queue={queue} />
              ))}
            </ul>
          ) : (
            <EmptyState
              className="mt-6"
              icon={<SearchX className="size-5" />}
              title={BROWSE.empty}
              body={f.liked && !likes.length ? 'You have not liked any releases yet. Tap the heart on a release to save it.' : BROWSE.emptyHint}
              action={
                <Button variant="secondary" onClick={() => setParams(new URLSearchParams(), { replace: true })}>
                  Clear search and filters
                </Button>
              }
            />
          )}
        </section>
      </div>

      <Drawer open={drawer} onClose={() => setDrawer(false)} label="Filters">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[1.25rem] font-semibold">Filters</h2>
          {count > 0 && (
            <button type="button" onClick={clear} className="inline-flex min-h-10 items-center rounded-[4px] text-[0.9rem] font-medium underline underline-offset-4">
              Clear {count}
            </button>
          )}
        </div>
        <FilterPanel f={f} set={set} />
        <Button className="sticky bottom-0 mt-8 w-full" onClick={() => setDrawer(false)}>
          Show {results.length} releases
        </Button>
      </Drawer>
    </Container>
  )
}
