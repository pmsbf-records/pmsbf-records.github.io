import { Pause, Play } from 'lucide-react'
import { Link } from 'react-router'

import { player } from '../audio/player'
import type { Track } from '../content'
import { cx } from '../lib/cx'
import { usePlayer } from '../lib/player'
import { Cover } from './Cover'

/** A square of sleeve art with a play button, used in the home page rail. */
export function ReleaseCard({ track, queue }: { track: Track; queue: string[] }) {
  const s = usePlayer()
  const playing = s.trackId === track.id && s.status === 'playing'
  return (
    <li className="w-[74vw] max-w-[420px] shrink-0 snap-start sm:w-[420px]">
      <div className="group relative aspect-square overflow-hidden rounded-[var(--radius-md)] bg-ink-2">
        <Cover track={track} className="size-full" rounded="" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent p-4 pt-16">
          <p className="text-[0.78rem] font-medium tracking-[0.06em] text-white/70 uppercase">{track.release}</p>
          <h3 className="mt-1 text-[1.35rem] leading-tight font-semibold text-white">
            <Link to={`/music/${track.id}`} className="stretched rounded-[4px] after:absolute after:inset-0 hover:underline hover:underline-offset-4">
              {track.title}
            </Link>
          </h3>
          <p className="text-[0.9rem] text-white/80">{track.artist}</p>
        </div>
        <button
          type="button"
          onClick={() => player.toggle(track.id, queue)}
          aria-label={`${playing ? 'Pause' : 'Play'} ${track.title} by ${track.artist}`}
          className={cx(
            'absolute top-3.5 right-3.5 z-10 inline-grid size-12 place-items-center rounded-full bg-white/92 text-ink backdrop-blur transition-[opacity,transform] duration-[var(--duration-base)] hover:bg-white sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:focus-visible:translate-y-0 sm:focus-visible:opacity-100',
            playing && 'sm:translate-y-0 sm:opacity-100',
          )}
        >
          {playing ? <Pause aria-hidden className="size-4.5" fill="currentColor" /> : <Play aria-hidden className="size-4.5 translate-x-[1px]" fill="currentColor" />}
        </button>
      </div>
      <p className="mt-3 text-[0.925rem] text-muted">
        {track.genre} · {track.bpm} BPM
      </p>
    </li>
  )
}
