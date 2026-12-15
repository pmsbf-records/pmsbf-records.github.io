import { ChevronDown, Repeat, SkipBack, SkipForward, SlidersHorizontal, Volume1, Volume2, VolumeX, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import { Link } from 'react-router'

import { getTrack, player } from '../audio/player'
import { trackSeconds } from '../audio/synth'
import { STEMS, type Track } from '../content'
import { cx } from '../lib/cx'
import { formatTime, usePlayer, usePosition } from '../lib/player'
import { IconButton } from './Button'
import { Cover } from './Cover'
import { Menu } from './Menu'
import { PlayButton } from './PlayButton'
import { AddToPlaylist, LikeButton } from './TrackActions'
import { Waveform } from './Waveform'

/** Space toggles playback when focus is not in a control. */
function useSpaceToggle(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.repeat) return
      const el = document.activeElement
      if (el && el !== document.body && el.id !== 'main' && el.tagName !== 'MAIN') return
      e.preventDefault()
      player.toggle()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [enabled])
}

export function PlayerBar() {
  const s = usePlayer()
  const track = getTrack(s.trackId)
  useSpaceToggle(!!track)
  return <AnimatePresence>{track && <Bar key="bar" track={track} />}</AnimatePresence>
}

function Bar({ track }: { track: Track }) {
  const s = usePlayer()
  const pos = usePosition()
  const duration = s.duration || trackSeconds(track)
  const i = s.queue.indexOf(track.id)
  const VolumeIcon = s.muted || s.volume === 0 ? VolumeX : s.volume < 0.5 ? Volume1 : Volume2
  const mutedStems = STEMS.filter((x) => !s.stems[x.id]).length

  return (
    <motion.section
      aria-label="Player"
      initial={{ y: '110%' }}
      animate={{ y: 0 }}
      exit={{ y: '110%' }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-line-soft bg-surface/95 shadow-[var(--shadow-bar)] backdrop-blur-md"
    >
      <div className="mx-auto grid max-w-[1500px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3 py-2.5 sm:px-6 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_auto] lg:gap-6">
        <div className="flex min-w-0 items-center gap-3">
          <Cover track={track} className="size-11 sm:size-12" />
          <div className="min-w-0">
            <Link to={`/music/${track.id}`} className="block truncate rounded-[4px] text-[0.925rem] font-semibold hover:underline hover:underline-offset-4">
              {track.title}
            </Link>
            <p className="truncate text-[0.8rem] text-muted">
              {track.artist}
              {s.status === 'error' && <span className="ml-2 font-medium text-danger">{s.error}</span>}
            </p>
          </div>
          <LikeButton track={track} className="hidden sm:inline-grid" />
        </div>

        <div className="order-3 col-span-2 flex items-center gap-3 lg:order-none lg:col-span-1">
          <span className="w-10 text-right text-[0.8rem] text-muted tabular-nums">{formatTime(pos)}</span>
          <Waveform track={track} height={30} bars={140} label="Seek" className="flex-1" />
          <span className="w-10 text-[0.8rem] text-muted tabular-nums">{formatTime(duration)}</span>
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1">
          <IconButton aria-label="Previous track" onClick={() => player.prev()}>
            <SkipBack aria-hidden className="size-[18px]" fill="currentColor" />
          </IconButton>
          <PlayButton track={track} size="sm" />
          <IconButton aria-label="Next track" disabled={i < 0 || i >= s.queue.length - 1} onClick={() => player.next()}>
            <SkipForward aria-hidden className="size-[18px]" fill="currentColor" />
          </IconButton>
          <span className="mx-1 hidden h-6 w-px bg-line md:block" />
          <IconButton aria-label="Loop preview" aria-pressed={s.loop} onClick={() => player.setLoop(!s.loop)} className={cx('hidden md:inline-grid', s.loop && 'bg-ink text-white hover:bg-ink-2')}>
            <Repeat aria-hidden className="size-[18px]" />
          </IconButton>
          <Menu
            label="Stems"
            align="end"
            placement="top"
            width="w-60"
            header={<p className="px-3 pt-2 pb-1.5 text-[0.8rem] font-medium text-muted">Stems: mute any part</p>}
            items={STEMS.map((st) => ({ id: st.id, label: st.label, checked: s.stems[st.id], keepOpen: true, icon: <span className={cx('round mt-1 block size-2.5 rounded-full border border-ink', s.stems[st.id] && 'bg-ink')} />, onSelect: () => player.toggleStem(st.id) }))}
            trigger={({ props }) => (
              <span className="relative hidden md:inline-block">
                <IconButton aria-label={mutedStems ? `Stems, ${mutedStems} muted` : 'Stems'} {...props}>
                  <SlidersHorizontal aria-hidden className="size-[18px]" />
                </IconButton>
                {mutedStems > 0 && <span aria-hidden className="round absolute top-1 right-1 size-2 rounded-full bg-accent" />}
              </span>
            )}
          />
          <div className="hidden items-center gap-1 xl:flex">
            <IconButton aria-label={s.muted ? 'Unmute' : 'Mute'} aria-pressed={s.muted} onClick={() => player.toggleMute()}>
              <VolumeIcon aria-hidden className="size-[18px]" />
            </IconButton>
            <input type="range" min={0} max={100} value={Math.round((s.muted ? 0 : s.volume) * 100)} onChange={(e) => player.setVolume(Number(e.target.value) / 100)} aria-label="Volume" className="h-10 w-24 cursor-pointer accent-ink" />
          </div>
          <AddToPlaylist track={track} placement="top" className="hidden sm:inline-grid" />
          <IconButton aria-label="Close player" onClick={() => player.close()} className="hidden sm:inline-grid">
            <X aria-hidden className="size-[18px]" />
          </IconButton>
          <IconButton aria-label="Close player" onClick={() => player.close()} className="sm:hidden">
            <ChevronDown aria-hidden className="size-[18px]" />
          </IconButton>
        </div>
      </div>
    </motion.section>
  )
}
