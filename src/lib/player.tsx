import { useEffect, useState, useSyncExternalStore } from 'react'

import { player, type PlayerState } from '../audio/player'

export function usePlayer(): PlayerState {
  return useSyncExternalStore(player.subscribe, player.getState, player.getState)
}

/** Current playback position in seconds, refreshed every animation frame while playing. */
export function usePosition(active = true) {
  const { status, trackId } = usePlayer()
  const [pos, setPos] = useState(() => player.position())
  useEffect(() => {
    setPos(player.position())
    if (!active || status !== 'playing') return
    let raf = 0
    const tick = () => {
      setPos(player.position())
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, status, trackId])
  useEffect(() => player.subscribe(() => setPos(player.position())), [])
  return pos
}

export function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) sec = 0
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}
