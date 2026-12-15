// One shared player for the whole site. React reads it through
// useSyncExternalStore (see lib/player.tsx); everything else calls methods.
import { STEMS, TRACKS, type StemId, type Track } from '../content'
import { readJson, writeJson } from '../lib/storage'
import { renderStems, type StemBuffers } from './synth'

export type PlayerStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'error'
export type PlayerState = {
  trackId: string | null
  queue: string[]
  status: PlayerStatus
  duration: number
  volume: number
  muted: boolean
  loop: boolean
  stems: Record<StemId, boolean>
  error: string | null
}

const KEY = 'pmsbf.player.v1'
const ALL_ON = Object.fromEntries(STEMS.map((s) => [s.id, true])) as Record<StemId, boolean>
const byId = new Map(TRACKS.map((t) => [t.id, t]))
export const getTrack = (id: string | null | undefined): Track | undefined => (id ? byId.get(id) : undefined)

type Saved = { trackId: string | null; queue: string[]; volume: number; muted: boolean; loop: boolean }

class Player {
  private state: PlayerState
  private listeners = new Set<() => void>()
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private gains: Partial<Record<StemId, GainNode>> = {}
  private sources: AudioBufferSourceNode[] = []
  private cache = new Map<string, Promise<StemBuffers>>()
  private buffers: StemBuffers | null = null
  private startedAt = 0
  private offset = 0
  private token = 0

  constructor() {
    const saved = readJson<Partial<Saved>>(KEY, {})
    const trackId = saved.trackId && byId.has(saved.trackId) ? saved.trackId : null
    this.state = {
      trackId,
      queue: (saved.queue ?? []).filter((id) => byId.has(id)),
      status: trackId ? 'paused' : 'idle',
      duration: 0,
      volume: typeof saved.volume === 'number' ? Math.min(1, Math.max(0, saved.volume)) : 0.8,
      muted: !!saved.muted,
      loop: !!saved.loop,
      stems: { ...ALL_ON },
      error: null,
    }
  }

  subscribe = (fn: () => void) => {
    this.listeners.add(fn)
    return () => void this.listeners.delete(fn)
  }
  getState = () => this.state

  private set(patch: Partial<PlayerState>) {
    this.state = { ...this.state, ...patch }
    const { trackId, queue, volume, muted, loop } = this.state
    writeJson(KEY, { trackId, queue, volume, muted, loop } satisfies Saved)
    this.listeners.forEach((l) => l())
    this.syncMediaSession()
  }

  private ensureContext() {
    if (!this.ctx) {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      this.ctx = new Ctx()
      this.master = this.ctx.createGain()
      this.master.connect(this.ctx.destination)
      for (const s of STEMS) {
        const g = this.ctx.createGain()
        g.connect(this.master)
        this.gains[s.id] = g
      }
      this.applyGains()
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume()
    return this.ctx
  }

  private applyGains() {
    if (!this.ctx || !this.master) return
    const now = this.ctx.currentTime
    this.master.gain.setTargetAtTime(this.state.muted ? 0 : this.state.volume, now, 0.015)
    for (const s of STEMS) this.gains[s.id]?.gain.setTargetAtTime(this.state.stems[s.id] ? 1 : 0, now, 0.02)
  }

  /** Renders (or reuses) a track's stems. Keeps the last few in memory. */
  load(track: Track) {
    let p = this.cache.get(track.id)
    if (!p) {
      p = renderStems(track)
      this.cache.set(track.id, p)
      p.catch(() => this.cache.delete(track.id))
      if (this.cache.size > 5) this.cache.delete(this.cache.keys().next().value as string)
    }
    return p
  }

  /** Plays a track from `at` seconds (or a fraction with `fraction`), optionally replacing the queue. */
  async play(id: string, opts: { queue?: string[]; at?: number; fraction?: number; stems?: Record<StemId, boolean> } = {}) {
    const track = byId.get(id)
    if (!track) return
    const ctx = this.ensureContext()
    const same = this.state.trackId === id && this.buffers
    this.stopSources()
    const token = ++this.token
    const queue = opts.queue ?? (this.state.queue.includes(id) ? this.state.queue : [id])
    if (!same) {
      this.buffers = null
      this.set({ trackId: id, queue, status: 'loading', error: null, stems: { ...ALL_ON, ...opts.stems } })
      this.applyGains()
    } else if (opts.queue) this.set({ queue })
    try {
      const buffers = await this.load(track)
      if (token !== this.token) return
      this.buffers = buffers
      const duration = buffers.drums.duration
      const at = opts.fraction != null ? opts.fraction * duration : (opts.at ?? (same ? this.offset : 0))
      this.startSources(ctx, Math.max(0, Math.min(duration - 0.05, at)))
      this.set({ status: 'playing', duration })
    } catch {
      if (token === this.token) this.set({ status: 'error', error: 'This preview could not be generated in your browser.' })
    }
  }

  private startSources(ctx: AudioContext, at: number) {
    if (!this.buffers) return
    const token = this.token
    const when = ctx.currentTime + 0.03
    this.sources = STEMS.map((s) => {
      const src = ctx.createBufferSource()
      src.buffer = this.buffers![s.id]
      src.loop = this.state.loop
      src.connect(this.gains[s.id]!)
      src.start(when, at)
      return src
    })
    this.startedAt = when - at
    this.offset = at
    this.sources[0].onended = () => {
      if (token !== this.token || this.state.loop) return
      this.offset = 0
      this.sources = []
      this.next(true)
    }
  }

  private stopSources() {
    this.token++
    for (const s of this.sources) {
      s.onended = null
      try {
        s.stop()
      } catch {
        /* already stopped */
      }
      s.disconnect()
    }
    this.sources = []
  }

  position() {
    if (this.state.status !== 'playing' || !this.ctx) return this.offset
    const d = this.state.duration || 1
    const p = Math.max(0, this.ctx.currentTime - this.startedAt)
    return this.state.loop ? p % d : Math.min(p, d)
  }

  pause() {
    if (this.state.status !== 'playing') return
    this.offset = this.position()
    this.stopSources()
    this.set({ status: 'paused' })
  }

  toggle(id?: string, queue?: string[]) {
    const target = id ?? this.state.trackId
    if (!target) return
    if (target === this.state.trackId && this.state.status === 'playing') return this.pause()
    if (target === this.state.trackId && this.state.status === 'loading') return
    void this.play(target, { queue })
  }

  seek(seconds: number) {
    const d = this.state.duration
    if (!this.buffers || !d) {
      if (this.state.trackId) void this.play(this.state.trackId, { at: seconds })
      return
    }
    const at = Math.max(0, Math.min(d - 0.05, seconds))
    if (this.state.status === 'playing' && this.ctx) {
      this.stopSources()
      this.startSources(this.ctx, at)
    } else {
      this.offset = at
      this.listeners.forEach((l) => l())
    }
  }

  next(auto = false) {
    const { queue, trackId } = this.state
    const i = queue.indexOf(trackId ?? '')
    const nextId = queue[i + 1]
    if (nextId) return void this.play(nextId, { at: 0 })
    if (auto) {
      this.offset = 0
      this.set({ status: 'paused' })
    }
  }

  prev() {
    if (this.position() > 3) return this.seek(0)
    const { queue, trackId } = this.state
    const i = queue.indexOf(trackId ?? '')
    if (i > 0) void this.play(queue[i - 1], { at: 0 })
    else this.seek(0)
  }

  setVolume(v: number) {
    this.set({ volume: Math.min(1, Math.max(0, v)), muted: v <= 0 })
    this.applyGains()
  }
  toggleMute() {
    this.set({ muted: !this.state.muted })
    this.applyGains()
  }
  toggleStem(id: StemId) {
    this.set({ stems: { ...this.state.stems, [id]: !this.state.stems[id] } })
    this.applyGains()
  }
  setLoop(loop: boolean) {
    this.set({ loop })
    for (const s of this.sources) s.loop = loop
  }
  close() {
    this.stopSources()
    this.offset = 0
    this.buffers = null
    this.set({ trackId: null, queue: [], status: 'idle', duration: 0 })
  }

  /** The rendered stems of the current track, for downloads. */
  async stemsFor(track: Track) {
    return this.load(track)
  }

  private syncMediaSession() {
    if (!('mediaSession' in navigator)) return
    const t = getTrack(this.state.trackId)
    try {
      if (t && typeof MediaMetadata !== 'undefined') navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, album: t.release })
      navigator.mediaSession.playbackState = this.state.status === 'playing' ? 'playing' : 'paused'
      navigator.mediaSession.setActionHandler('play', () => this.toggle())
      navigator.mediaSession.setActionHandler('pause', () => this.pause())
      navigator.mediaSession.setActionHandler('nexttrack', () => this.next())
      navigator.mediaSession.setActionHandler('previoustrack', () => this.prev())
    } catch {
      /* unsupported action */
    }
  }
}

export const player = new Player()
