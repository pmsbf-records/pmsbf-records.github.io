import { LoaderCircle, Pause, Play } from 'lucide-react'

import { player } from '../audio/player'
import type { Track } from '../content'
import { cx } from '../lib/cx'
import { usePlayer } from '../lib/player'

/** Round play/pause for one track. `queue` becomes the player queue when it starts. */
export function PlayButton({ track, queue, size = 'md', tone = 'solid', className, force, forceState }: { track: Track; queue?: string[]; size?: 'sm' | 'md' | 'lg'; tone?: 'solid' | 'glass' | 'white'; className?: string; force?: 'hover' | 'focus' | 'pressed'; forceState?: 'playing' | 'loading' }) {
  const s = usePlayer()
  const current = s.trackId === track.id
  const playing = forceState ? forceState === 'playing' : current && s.status === 'playing'
  const loading = forceState ? forceState === 'loading' : current && s.status === 'loading'
  const Icon = loading ? LoaderCircle : playing ? Pause : Play
  return (
    <button
      type="button"
      data-force={force}
      aria-label={`${playing ? 'Pause' : 'Play'} ${track.title}`}
      aria-busy={loading || undefined}
      onClick={(e) => {
        e.stopPropagation()
        player.toggle(track.id, queue)
      }}
      className={cx(
        'round inline-grid shrink-0 place-items-center rounded-full transition-[background-color,transform] duration-[var(--duration-fast)] active:scale-95 data-[force=pressed]:scale-95',
        size === 'sm' && 'size-10',
        size === 'md' && 'size-12',
        size === 'lg' && 'size-16',
        tone === 'solid' && 'bg-ink text-white hover:bg-ink-2 data-[force=hover]:bg-ink-2',
        tone === 'white' && 'bg-white text-ink hover:bg-[#eaeae5] data-[force=hover]:bg-[#eaeae5]',
        tone === 'glass' && 'bg-black/55 text-white backdrop-blur-sm hover:bg-black/75 data-[force=hover]:bg-black/75',
        className,
      )}
    >
      <Icon aria-hidden className={cx(size === 'lg' ? 'size-6' : 'size-[18px]', loading && 'animate-spin', !playing && !loading && 'translate-x-[1px]')} fill={loading ? 'none' : 'currentColor'} />
    </button>
  )
}
