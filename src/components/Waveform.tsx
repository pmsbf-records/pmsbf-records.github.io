import { useMemo, type KeyboardEvent, type PointerEvent } from 'react'

import { player } from '../audio/player'
import { peaks, trackSeconds } from '../audio/synth'
import type { Track } from '../content'
import { cx } from '../lib/cx'
import { formatTime, usePlayer, usePosition } from '../lib/player'

/**
 * Seekable waveform. On the current track it shows progress and seeks; on
 * any other track a click starts playback from that point.
 */
export function Waveform({ track, queue, height = 40, bars = 96, className, label }: { track: Track; queue?: string[]; height?: number; bars?: number; className?: string; label?: string }) {
  const s = usePlayer()
  const current = s.trackId === track.id
  const pos = usePosition(current)
  const duration = current && s.duration ? s.duration : trackSeconds(track)
  const progress = current ? Math.min(1, pos / duration) : 0
  const data = useMemo(() => peaks(track, bars), [track, bars])
  const gap = 0.35
  const w = 1 - gap

  const seekTo = (fraction: number) => {
    const f = Math.min(0.999, Math.max(0, fraction))
    if (current && s.status !== 'loading') player.seek(f * duration)
    else void player.play(track.id, { fraction: f, queue })
  }
  const onPointer = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    seekTo((e.clientX - r.left) / r.width)
  }
  const onKey = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 0.1 : 0.05
    const map: Record<string, number> = { ArrowRight: progress + step, ArrowUp: progress + step, ArrowLeft: progress - step, ArrowDown: progress - step, Home: 0, End: 0.97 }
    if (e.key in map) {
      e.preventDefault()
      seekTo(map[e.key])
    }
  }

  const svg = (fill: string) => (
    <svg viewBox={`0 0 ${bars} 100`} preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
      {data.map((p, i) => (
        <rect key={i} x={i + gap / 2} width={w} y={50 - p * 50} height={p * 100} rx={0.4} fill={fill} />
      ))}
    </svg>
  )

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={label ?? `Seek in ${track.title}`}
      aria-valuemin={0}
      aria-valuemax={Math.round(duration)}
      aria-valuenow={Math.round(progress * duration)}
      aria-valuetext={`${formatTime(progress * duration)} of ${formatTime(duration)}`}
      onPointerDown={onPointer}
      onKeyDown={onKey}
      className={cx('group relative w-full cursor-pointer touch-none rounded-[var(--radius-xs)]', className)}
      style={{ height }}
    >
      {svg('var(--color-wave)')}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - progress * 100}% 0 0)` }}>
        {svg('var(--color-ink)')}
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-ink opacity-0 transition-opacity group-hover:opacity-30" style={{ left: `${progress * 100}%` }} />
    </div>
  )
}
