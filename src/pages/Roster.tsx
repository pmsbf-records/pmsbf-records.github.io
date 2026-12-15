import { Play } from 'lucide-react'
import { useParams } from 'react-router'

import { player } from '../audio/player'
import { Button, ButtonLink } from '../components/Button'
import { Tag } from '../components/Chip'
import { Cover } from '../components/Cover'
import { Container, PageHeader } from '../components/Layout'
import { TrackRow } from '../components/TrackRow'
import { ROSTER, ROSTER_PAGE, TRACKS, type Artist } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const byArtist = (name: string) => TRACKS.filter((t) => t.artist === name).sort((a, b) => b.added.localeCompare(a.added))

function ArtistBlock({ artist }: { artist: Artist }) {
  const tracks = byArtist(artist.name)
  const newest = tracks[0]
  const queue = tracks.map((t) => t.id)
  return (
    <section id={artist.id} aria-labelledby={`${artist.id}-title`} className="grid scroll-mt-28 gap-6 border-t border-line pt-10 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-10">
      <div>
        {newest && <Cover track={newest} className="w-full max-w-60" rounded="rounded-[var(--radius-md)]" />}
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[0.85rem]">
          <dt className="text-muted">From</dt>
          <dd>{artist.city}</dd>
          <dt className="text-muted">With us</dt>
          <dd>since {artist.since}</dd>
        </dl>
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h2 id={`${artist.id}-title`} className="font-display text-[2rem] leading-tight font-semibold sm:text-[2.6rem]">
            {artist.name}
          </h2>
          {artist.tags.map((t) => (
            <Tag key={t} tone="pill">
              {t}
            </Tag>
          ))}
        </div>
        <p className="mt-3 max-w-2xl text-[1rem] leading-relaxed text-muted">{artist.blurb}</p>
        <p className="mt-3 text-[0.925rem]">
          <span className="text-muted">Latest: </span>
          <span className="font-semibold">{artist.latest}</span>
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button icon={<Play className="size-4" fill="currentColor" />} disabled={!newest} onClick={() => newest && void player.play(newest.id, { queue, at: 0 })}>
            Play {artist.name}
          </Button>
          <ButtonLink to={`/music?q=${encodeURIComponent(artist.name)}`} variant="secondary">
            {ROSTER_PAGE.allLoops}
          </ButtonLink>
        </div>
        <ul className="mt-6 flex flex-col gap-1 border-t border-line-soft pt-4">
          {tracks.slice(0, 3).map((t) => (
            <TrackRow key={t.id} track={t} queue={queue} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Roster() {
  const { id } = useParams()
  const single = id ? ROSTER.find((a) => a.id === id) : undefined
  useDocumentTitle(single?.name ?? 'Roster')
  const artists = single ? [single] : ROSTER
  return (
    <Container>
      {single ? (
        <PageHeader eyebrow="On the roster" title={single.name} lead={`${single.city} · with the label since ${single.since} · latest release ${single.latest}`}>
          <ButtonLink to="/roster" variant="secondary" className="mt-6">
            All {ROSTER.length} artists
          </ButtonLink>
        </PageHeader>
      ) : (
        <PageHeader eyebrow={`${ROSTER.length} artists`} title={ROSTER_PAGE.title} lead={ROSTER_PAGE.lead} />
      )}
      <div className="flex flex-col gap-12">
        {artists.map((a) => (
          <ArtistBlock key={a.id} artist={a} />
        ))}
      </div>
      {!single && (
        <section aria-labelledby="roster-demos" className="mt-20 rounded-[var(--radius-xl)] bg-surface p-8 sm:p-12">
          <h2 id="roster-demos" className="font-display text-[1.9rem] font-semibold sm:text-[2.4rem]">
            Want to be on this page?
          </h2>
          <p className="mt-3 max-w-2xl text-[1rem] text-muted">We add one or two artists a year and we listen to every demo that arrives. Two tracks and a link is enough.</p>
          <ButtonLink to="/demos" className="mt-6">
            Send a demo
          </ButtonLink>
        </section>
      )}
    </Container>
  )
}
