import { Heart } from 'lucide-react'
import { Link } from 'react-router'

import { getTrack } from '../audio/player'
import type { Playlist, Track } from '../content'
import { cx } from '../lib/cx'
import { Cover } from './Cover'
import { PlayButton } from './PlayButton'

/** 2x2 mosaic of the first four covers; a soft tile when empty. */
export function Mosaic({ trackIds, liked, className }: { trackIds: string[]; liked?: boolean; className?: string }) {
  const tracks = trackIds.map(getTrack).filter(Boolean).slice(0, 4) as Track[]
  if (liked)
    return (
      <div className={cx('grid aspect-square place-items-center overflow-hidden rounded-[var(--radius-md)] bg-ink text-accent', className)}>
        <Heart aria-hidden className="size-1/3" fill="currentColor" />
      </div>
    )
  if (tracks.length < 4)
    return <div className={cx('aspect-square overflow-hidden rounded-[var(--radius-md)] bg-pill', className)}>{tracks[0] && <Cover track={tracks[0]} className="size-full" rounded="" />}</div>
  return (
    <div className={cx('grid aspect-square grid-cols-2 overflow-hidden rounded-[var(--radius-md)]', className)}>
      {tracks.map((t) => (
        <Cover key={t.id} track={t} className="size-full" rounded="" />
      ))}
    </div>
  )
}

export function PlaylistCard({ playlist, liked, to }: { playlist: Playlist; liked?: boolean; to: string }) {
  const first = getTrack(playlist.trackIds[0])
  return (
    <li className="group relative">
      <div className="relative">
        <Mosaic trackIds={playlist.trackIds} liked={liked} className="transition-transform duration-[var(--duration-base)] group-hover:-translate-y-1" />
        {first && <PlayButton track={first} queue={playlist.trackIds} className="absolute right-3 bottom-3 z-10 shadow-[var(--shadow-float)]" />}
      </div>
      <h3 className="mt-3 text-[1.05rem] font-semibold">
        <Link to={to} className="stretched rounded-[4px] after:absolute after:inset-0 hover:underline hover:underline-offset-4">
          {playlist.name}
        </Link>
      </h3>
      <p className="text-[0.875rem] text-muted">
        {playlist.trackIds.length} {playlist.trackIds.length === 1 ? 'release' : 'releases'}
      </p>
    </li>
  )
}
