import { Link } from 'react-router'

import { trackSeconds } from '../audio/synth'
import type { Track } from '../content'
import { cx } from '../lib/cx'
import { formatTime, usePlayer } from '../lib/player'
import { Tag } from './Chip'
import { Cover } from './Cover'
import { Equalizer } from './Equalizer'
import { PlayButton } from './PlayButton'
import { AddToPlaylist, DownloadButton, LikeButton } from './TrackActions'
import { Waveform } from './Waveform'

/** One catalogue row: cover with play, title, waveform, stats, tags and actions. */
export function TrackRow({ track, queue, index, extra, className }: { track: Track; queue: string[]; index?: number; extra?: React.ReactNode; className?: string }) {
  const s = usePlayer()
  const current = s.trackId === track.id
  return (
    <li className={cx('group/row grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 rounded-[var(--radius-md)] px-2 py-2.5 transition-colors hover:bg-white/70 sm:gap-x-4 lg:grid-cols-[auto_minmax(0,15rem)_minmax(0,1fr)_5.5rem_minmax(0,9rem)_auto]', current && 'bg-white/80', className)}>
      <div className="relative">
        <Cover track={track} className="size-12 sm:size-14" />
        <PlayButton track={track} queue={queue} size="sm" tone="glass" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>
      <div className="min-w-0">
        <p className="flex items-center gap-2">
          {index != null && <span className="w-5 shrink-0 text-[0.8rem] text-muted tabular-nums">{index}</span>}
          <Link to={`/music/${track.id}`} className="truncate rounded-[4px] text-[0.975rem] font-semibold hover:underline hover:underline-offset-4">
            {track.title}
          </Link>
          {current && <Equalizer playing={s.status === 'playing'} className="text-ink" />}
        </p>
        <p className="truncate text-[0.85rem] text-muted">{track.artist}</p>
      </div>
      <div className="col-span-3 col-start-1 row-start-2 hidden sm:block lg:col-span-1 lg:col-start-auto lg:row-start-auto">
        <Waveform track={track} queue={queue} height={36} />
      </div>
      <p className="hidden text-[0.85rem] text-muted tabular-nums lg:block">
        <span className="block text-ink">{formatTime(track.length)}</span>
        {track.bpm} BPM
      </p>
      <div className="hidden min-w-0 gap-1.5 overflow-hidden lg:flex">
        <Tag>{track.genre}</Tag>
        <Tag>{track.moods[0]}</Tag>
      </div>
      <div className="flex items-center gap-0.5">
        {extra}
        <LikeButton track={track} />
        <AddToPlaylist track={track} />
        <DownloadButton track={track} className="hidden sm:inline-grid" />
      </div>
      <span className="sr-only">Preview length {formatTime(trackSeconds(track))}</span>
    </li>
  )
}
