import { ArrowLeft, Music4, RotateCcw } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { getTrack, player } from '../audio/player'
import { trackSeconds } from '../audio/synth'
import { Button, ButtonLink } from '../components/Button'
import { Tag } from '../components/Chip'
import { Cover } from '../components/Cover'
import { Container, EmptyState } from '../components/Layout'
import { PlayButton } from '../components/PlayButton'
import { AddToPlaylist, DownloadButton, LikeButton } from '../components/TrackActions'
import { TrackRow } from '../components/TrackRow'
import { Waveform } from '../components/Waveform'
import { NOT_FOUND, STEMS, TRACKS, artistOf, type StemId } from '../content'
import { cx } from '../lib/cx'
import { formatTime, usePlayer, usePosition } from '../lib/player'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const ALL = Object.fromEntries(STEMS.map((s) => [s.id, true])) as Record<StemId, boolean>
const date = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export function TrackDetail() {
  const { id } = useParams()
  const track = getTrack(id)
  useDocumentTitle(track?.title ?? NOT_FOUND.trackTitle)
  const s = usePlayer()
  const current = !!track && s.trackId === track.id
  const pos = usePosition(current)

  if (!track)
    return (
      <Container className="pt-36">
        <EmptyState icon={<Music4 className="size-5" />} title={NOT_FOUND.trackTitle} body={NOT_FOUND.trackBody} action={<ButtonLink to="/music">{NOT_FOUND.browse}</ButtonLink>} />
      </Container>
    )

  const stems = current ? s.stems : ALL
  const artist = artistOf(track.artist)
  const similar = TRACKS.filter((t) => t.id !== track.id && (t.artist === track.artist || t.genre === track.genre || t.moods.some((m) => track.moods.includes(m))))
    .sort((a, b) => Number(b.artist === track.artist) - Number(a.artist === track.artist) || Number(b.genre === track.genre) - Number(a.genre === track.genre) || b.plays - a.plays)
    .slice(0, 5)
  const queue = [track.id, ...similar.map((t) => t.id)]
  const preview = current && s.duration ? s.duration : trackSeconds(track)
  const toggleStem = (stem: StemId) => {
    if (current) player.toggleStem(stem)
    else void player.play(track.id, { queue, stems: { ...ALL, [stem]: false } })
  }
  const details: [string, React.ReactNode][] = [
    ['Release', track.release === track.title ? 'Single' : track.release],
    ['Artist', artist ? <Link to={`/roster/${artist.id}`} className="rounded-[4px] underline underline-offset-4">{track.artist}</Link> : track.artist],
    ['Genre', track.genre],
    ['Moods', track.moods.join(', ')],
    ['Tempo', `${track.bpm} BPM`],
    ['Key', `${track.key} ${track.minor ? 'minor' : 'major'}`],
    ['Full length', formatTime(track.length)],
    ['Preview', `${formatTime(trackSeconds(track))} loop`],
    ['Posted', date(track.added)],
  ]

  return (
    <Container className="pt-28 sm:pt-32">
      <Link to="/music" className="inline-flex min-h-10 items-center gap-2 rounded-[4px] text-[0.925rem] font-medium text-muted hover:text-ink">
        <ArrowLeft aria-hidden className="size-4" />
        The catalogue
      </Link>

      <section aria-labelledby="track-title" className="mt-4 grid gap-8 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-12">
        <Cover track={track} className="aspect-square w-full max-w-80" rounded="rounded-[var(--radius-md)]" />
        <div className="flex flex-col justify-end">
          <div className="flex flex-wrap gap-1.5">
            <Tag tone="pill">{track.release === track.title ? 'Single' : track.release}</Tag>
            <Tag>{track.genre}</Tag>
            {track.moods.map((m) => (
              <Tag key={m}>{m}</Tag>
            ))}
          </div>
          <h1 id="track-title" className="font-display mt-4 text-[2.8rem] leading-[1.02] font-semibold sm:text-[4.5rem]">
            {track.title}
          </h1>
          <p className="mt-2 text-[1.1rem] text-muted">
            {artist ? (
              <Link to={`/roster/${artist.id}`} className="rounded-[4px] hover:text-ink hover:underline hover:underline-offset-4">
                {track.artist}
              </Link>
            ) : (
              track.artist
            )}
          </p>
          <p className="mt-4 max-w-xl text-[1rem] leading-relaxed">{track.blurb}</p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <PlayButton track={track} queue={queue} size="lg" />
            <LikeButton track={track} className="size-12 bg-pill hover:bg-pill-hover" />
            <AddToPlaylist track={track} variant="button" align="start" />
            <DownloadButton track={track} stems={stems} variant="button" />
          </div>
        </div>
      </section>

      <section aria-label="Waveform" className="mt-10 rounded-[var(--radius-lg)] bg-surface p-5 sm:p-7">
        <Waveform track={track} queue={queue} height={96} bars={180} />
        <div className="mt-2 flex justify-between text-[0.8rem] text-muted tabular-nums">
          <span>{formatTime(current ? pos : 0)}</span>
          <span>Preview {formatTime(preview)}</span>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
        <section aria-labelledby="stems-title" className="rounded-[var(--radius-lg)] bg-surface p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 id="stems-title" className="text-[1.25rem] font-semibold">
                The parts
              </h2>
              <p className="mt-1 text-[0.925rem] text-muted">Turn parts on or off while it plays. Your download uses the parts you leave on.</p>
            </div>
            <Button variant="ghost" size="sm" icon={<RotateCcw className="size-4" />} disabled={!current || STEMS.every((x) => s.stems[x.id])} onClick={() => STEMS.forEach((x) => !s.stems[x.id] && player.toggleStem(x.id))}>
              Reset
            </Button>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {STEMS.map((st) => {
              const on = stems[st.id]
              return (
                <li key={st.id}>
                  <button type="button" aria-pressed={on} onClick={() => toggleStem(st.id)} className={cx('flex h-20 w-full flex-col items-start justify-between rounded-[var(--radius-md)] border p-3.5 text-left transition-colors duration-[var(--duration-fast)]', on ? 'border-ink bg-ink text-white' : 'border-line bg-sand text-muted hover:border-ink')}>
                    <span className="text-[0.95rem] font-semibold">{st.label}</span>
                    <span className="text-[0.8rem]">{on ? 'On' : 'Muted'}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </section>

        <section aria-labelledby="details-title" className="rounded-[var(--radius-lg)] bg-surface p-5 sm:p-7">
          <h2 id="details-title" className="text-[1.25rem] font-semibold">
            Details
          </h2>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 text-[0.925rem]">
            {details.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-muted">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          {artist && (
            <p className="mt-5 border-t border-line pt-4 text-[0.9rem] leading-relaxed text-muted">
              <span className="font-semibold text-ink">{artist.name}.</span> {artist.blurb}
            </p>
          )}
          <p className="mt-3 text-[0.9rem] text-muted">
            Free to play, keep and remix.{' '}
            <Link to="/faq" className="rounded-[4px] font-medium text-ink underline underline-offset-4">
              How you can use it
            </Link>
          </p>
        </section>
      </div>

      <section aria-labelledby="similar-title" className="mt-16">
        <h2 id="similar-title" className="font-display text-[2rem] font-semibold">
          More from the label
        </h2>
        <ul className="mt-5 flex flex-col gap-1">
          {similar.map((t) => (
            <TrackRow key={t.id} track={t} queue={queue} />
          ))}
        </ul>
      </section>
    </Container>
  )
}
