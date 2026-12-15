// Procedural music: each catalogue track is rendered from its seed, key,
// tempo and genre into four stems (drums, bass, chords, melody) with an
// OfflineAudioContext. Nothing is downloaded. Swap this module for real
// audio files by returning decoded AudioBuffers from `renderStems`.
import type { Genre, StemId, Track } from '../content'

export const SAMPLE_RATE = 22050
export const BARS = 8
export type StemBuffers = Record<StemId, AudioBuffer>

export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const KEYS: Record<string, number> = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 }
const MAJOR = [0, 2, 4, 5, 7, 9, 11]
const MINOR = [0, 2, 3, 5, 7, 8, 10]
const PROG_MAJOR = [
  [0, 4, 5, 3],
  [0, 5, 3, 4],
  [3, 4, 0, 5],
  [0, 3, 5, 4],
]
const PROG_MINOR = [
  [0, 5, 2, 6],
  [0, 3, 4, 0],
  [0, 6, 5, 6],
  [0, 2, 6, 5],
]

const freq = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

type ChordMode = 'pad' | 'stab' | 'arp' | 'pluck'
type Style = {
  kick: string
  snare: string
  hat: string
  bass: string
  swing: number
  chordWave: OscillatorType
  chordMode: ChordMode
  chordAttack: number
  chordCutoff: number
  sevenths: boolean
  bassWave: OscillatorType
  bassCutoff: number
  leadWave: OscillatorType
  leadDensity: number
  leadOctave: number
  leadDelay: number
  boom?: boolean
}

// Step patterns, 16 per bar: x = accent, o = soft, . = rest. Bass: r = root, 5 = fifth, 8 = octave.
const STYLES: Record<Genre, Style> = {
  'Lo-fi': { kick: 'x.....x...x.....', snare: '....x.......x...', hat: 'o.o.o.o.o.o.o.o.', bass: 'r.....r...5.....', swing: 0.14, chordWave: 'triangle', chordMode: 'pad', chordAttack: 0.06, chordCutoff: 1600, sevenths: true, bassWave: 'sine', bassCutoff: 600, leadWave: 'sine', leadDensity: 0.35, leadOctave: 1, leadDelay: 0.28 },
  Electronic: { kick: 'x...x...x...x...', snare: '....x.......x...', hat: '..o...o...o...o.', bass: '..r...r...r...8.', swing: 0, chordWave: 'sawtooth', chordMode: 'pad', chordAttack: 0.2, chordCutoff: 1400, sevenths: false, bassWave: 'sawtooth', bassCutoff: 500, leadWave: 'square', leadDensity: 0.75, leadOctave: 1, leadDelay: 0.32 },
  Cinematic: { kick: 'x.......x.......', snare: '................', hat: '................', bass: 'r...............', swing: 0, chordWave: 'sawtooth', chordMode: 'pad', chordAttack: 0.7, chordCutoff: 1100, sevenths: false, bassWave: 'sine', bassCutoff: 300, leadWave: 'triangle', leadDensity: 0.22, leadOctave: 1, leadDelay: 0.4, boom: true },
  Acoustic: { kick: 'x.......x.......', snare: '....o.......o...', hat: 'o.o.o.o.o.o.o.o.', bass: 'r...r...5...r...', swing: 0.06, chordWave: 'triangle', chordMode: 'arp', chordAttack: 0.005, chordCutoff: 2600, sevenths: false, bassWave: 'sine', bassCutoff: 500, leadWave: 'triangle', leadDensity: 0.3, leadOctave: 1, leadDelay: 0.22 },
  'Hip hop': { kick: 'x.....x.x.....x.', snare: '....x.......x...', hat: 'o.o.o.o.o.o.o.oo', bass: 'r.....r.r.....5.', swing: 0.1, chordWave: 'square', chordMode: 'stab', chordAttack: 0.01, chordCutoff: 1200, sevenths: true, bassWave: 'square', bassCutoff: 380, leadWave: 'sine', leadDensity: 0.4, leadOctave: 2, leadDelay: 0.25 },
  Ambient: { kick: '................', snare: '................', hat: 'o.......o.......', bass: 'r...............', swing: 0, chordWave: 'sine', chordMode: 'pad', chordAttack: 1.2, chordCutoff: 2000, sevenths: true, bassWave: 'sine', bassCutoff: 300, leadWave: 'sine', leadDensity: 0.18, leadOctave: 2, leadDelay: 0.55 },
  Pop: { kick: 'x...x...x...x...', snare: '....x.......x...', hat: 'o.o.o.o.o.o.o.o.', bass: 'r.r.r.r.r.r.5.5.', swing: 0, chordWave: 'square', chordMode: 'stab', chordAttack: 0.01, chordCutoff: 1800, sevenths: false, bassWave: 'sawtooth', bassCutoff: 700, leadWave: 'square', leadDensity: 0.6, leadOctave: 1, leadDelay: 0.2 },
  Funk: { kick: 'x..x..x...x..x..', snare: '....x..o....x...', hat: 'oooooooooooooooo', bass: 'r..8..r.5..r.8..', swing: 0.05, chordWave: 'square', chordMode: 'stab', chordAttack: 0.005, chordCutoff: 2200, sevenths: true, bassWave: 'square', bassCutoff: 900, leadWave: 'sawtooth', leadDensity: 0.45, leadOctave: 1, leadDelay: 0.18 },
}

export function trackSeconds(track: Pick<Track, 'bpm'>) {
  return (BARS * 4 * 60) / track.bpm
}

let noise: Float32Array | null = null
function noiseBuffer(ctx: BaseAudioContext) {
  if (!noise) {
    const r = rng(7)
    noise = new Float32Array(SAMPLE_RATE)
    for (let i = 0; i < noise.length; i++) noise[i] = r() * 2 - 1
  }
  const b = ctx.createBuffer(1, noise.length, SAMPLE_RATE)
  b.copyToChannel(noise as Float32Array<ArrayBuffer>, 0)
  return b
}

type Voice = { at: number; dur: number; hz: number; wave: OscillatorType; gain: number; attack: number; release: number; cutoff: number; detune?: number }

function voice(ctx: BaseAudioContext, dest: AudioNode, v: Voice) {
  const osc = ctx.createOscillator()
  osc.type = v.wave
  osc.frequency.value = v.hz
  if (v.detune) osc.detune.value = v.detune
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = v.cutoff
  const g = ctx.createGain()
  const end = v.at + v.dur
  g.gain.setValueAtTime(0, v.at)
  g.gain.linearRampToValueAtTime(v.gain, v.at + Math.max(0.003, v.attack))
  g.gain.setValueAtTime(v.gain, Math.max(v.at + v.attack, end - 0.001))
  g.gain.exponentialRampToValueAtTime(0.0001, end + v.release)
  osc.connect(filter).connect(g).connect(dest)
  osc.start(v.at)
  osc.stop(end + v.release + 0.05)
}

function kick(ctx: BaseAudioContext, dest: AudioNode, at: number, vel: number, boom = false) {
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.frequency.setValueAtTime(boom ? 110 : 150, at)
  osc.frequency.exponentialRampToValueAtTime(boom ? 32 : 45, at + (boom ? 0.6 : 0.18))
  g.gain.setValueAtTime(0.0001, at)
  g.gain.exponentialRampToValueAtTime(vel, at + 0.004)
  g.gain.exponentialRampToValueAtTime(0.0001, at + (boom ? 1.6 : 0.42))
  osc.connect(g).connect(dest)
  osc.start(at)
  osc.stop(at + (boom ? 1.7 : 0.5))
}

function noiseHit(ctx: BaseAudioContext, dest: AudioNode, at: number, vel: number, type: BiquadFilterType, hz: number, decay: number) {
  const src = ctx.createBufferSource()
  src.buffer = noiseBuffer(ctx)
  const f = ctx.createBiquadFilter()
  f.type = type
  f.frequency.value = hz
  const g = ctx.createGain()
  g.gain.setValueAtTime(vel, at)
  g.gain.exponentialRampToValueAtTime(0.0001, at + decay)
  src.connect(f).connect(g).connect(dest)
  src.start(at, (at * 7.13) % 0.5)
  src.stop(at + decay + 0.02)
}

function delayBus(ctx: BaseAudioContext, dest: AudioNode, time: number, feedback: number, mix: number) {
  const input = ctx.createGain()
  const d = ctx.createDelay(2)
  d.delayTime.value = time
  const fb = ctx.createGain()
  fb.gain.value = feedback
  const wet = ctx.createGain()
  wet.gain.value = mix
  const tone = ctx.createBiquadFilter()
  tone.type = 'lowpass'
  tone.frequency.value = 2400
  input.connect(dest)
  input.connect(d)
  d.connect(tone).connect(fb).connect(d)
  tone.connect(wet).connect(dest)
  return input
}

const vel = (c: string) => (c === 'x' ? 1 : c === 'o' ? 0.55 : 0)

function chordNotes(root: number, scale: number[], degree: number, sevenths: boolean) {
  const n = (d: number) => root + scale[d % 7] + 12 * Math.floor(d / 7)
  const notes = [n(degree), n(degree + 2), n(degree + 4)]
  if (sevenths) notes.push(n(degree + 6))
  return notes
}

type Plan = { track: Track; style: Style; root: number; scale: number[]; prog: number[]; step: number; r: () => number }

function plan(track: Track): Plan {
  const r = rng(track.seed * 9973)
  const style = STYLES[track.genre]
  const scale = track.minor ? MINOR : MAJOR
  const progs = track.minor ? PROG_MINOR : PROG_MAJOR
  const prog = progs[Math.floor(r() * progs.length)]
  return { track, style, root: 57 + ((KEYS[track.key] ?? 0) + 3) % 12, scale, prog, step: 60 / track.bpm / 4, r }
}

const stepTime = (p: Plan, bar: number, s: number) => (bar * 16 + s) * p.step + (s % 2 === 1 ? p.style.swing * p.step : 0)

function renderDrums(ctx: BaseAudioContext, p: Plan) {
  const out = ctx.createGain()
  out.connect(ctx.destination)
  const { style } = p
  const energy = p.track.energy
  for (let bar = 0; bar < BARS; bar++) {
    const intro = bar < 2 && energy < 5
    for (let s = 0; s < 16; s++) {
      const at = stepTime(p, bar, s)
      const k = vel(style.kick[s])
      const sn = vel(style.snare[s])
      const h = vel(style.hat[s])
      if (k && !intro) kick(ctx, out, at, 0.9 * k, style.boom)
      if (sn && !intro) {
        noiseHit(ctx, out, at, 0.38 * sn, 'bandpass', 1800, 0.18)
        if (p.track.genre !== 'Acoustic') voice(ctx, out, { at, dur: 0.02, hz: 190, wave: 'triangle', gain: 0.25 * sn, attack: 0.001, release: 0.08, cutoff: 3000 })
      }
      if (h) noiseHit(ctx, out, at, (intro ? 0.12 : 0.18) * h * (0.75 + p.r() * 0.25), 'highpass', 7000, p.track.genre === 'Ambient' ? 0.3 : 0.05)
    }
    // A short fill into the next phrase.
    if (bar % 4 === 3 && energy >= 3 && !style.boom) {
      for (const s of [13, 14, 15]) noiseHit(ctx, out, stepTime(p, bar, s), 0.22, 'bandpass', 2200, 0.1)
    }
    if (style.boom && bar % 2 === 1) noiseHit(ctx, out, stepTime(p, bar, 12), 0.25, 'lowpass', 400, 0.6)
  }
}

function renderBass(ctx: BaseAudioContext, p: Plan) {
  const { style } = p
  for (let bar = 1; bar < BARS; bar++) {
    const degree = p.prog[bar % 4]
    const root = chordNotes(p.root - 24, p.scale, degree, false)[0]
    for (let s = 0; s < 16; s++) {
      const c = style.bass[s]
      if (c === '.') continue
      const note = c === 'r' ? root : c === '5' ? root + 7 : root + 12
      let len = 1
      while (s + len < 16 && style.bass[s + len] === '.') len++
      const dur = Math.min(len, style.boom || p.track.genre === 'Ambient' ? 16 : 3) * p.step * 0.9
      voice(ctx, ctx.destination, { at: stepTime(p, bar, s), dur, hz: freq(note), wave: style.bassWave, gain: style.bassWave === 'sine' ? 0.26 : 0.3, attack: 0.01, release: 0.08, cutoff: style.bassCutoff })
    }
  }
}

function renderChords(ctx: BaseAudioContext, p: Plan) {
  const { style } = p
  const bus = p.track.genre === 'Ambient' || p.track.genre === 'Cinematic' ? delayBus(ctx, ctx.destination, p.step * 6, 0.35, 0.35) : ctx.destination
  const barLen = p.step * 16
  for (let bar = 0; bar < BARS; bar++) {
    const notes = chordNotes(p.root, p.scale, p.prog[bar % 4], style.sevenths)
    const bt = bar * barLen
    if (style.chordMode === 'pad') {
      notes.forEach((n, i) => {
        for (const det of [-6, 6]) voice(ctx, bus, { at: bt, dur: barLen * 0.96, hz: freq(n), wave: style.chordWave, gain: 0.07 + (i === 0 ? 0.02 : 0), attack: style.chordAttack, release: 0.3, cutoff: style.chordCutoff, detune: det })
      })
      if (p.track.genre === 'Cinematic' && bar >= 4) voice(ctx, bus, { at: bt, dur: barLen * 0.96, hz: freq(notes[0] + 12), wave: 'sawtooth', gain: 0.05, attack: 0.5, release: 0.4, cutoff: 1800 })
    } else if (style.chordMode === 'stab') {
      const hits = p.track.genre === 'Pop' ? [0, 3, 6, 10, 12] : p.track.genre === 'Funk' ? [2, 6, 9, 14] : [0, 7, 10]
      for (const s of hits) notes.forEach((n) => voice(ctx, bus, { at: stepTime(p, bar, s), dur: p.step * 0.7, hz: freq(n), wave: style.chordWave, gain: 0.085, attack: style.chordAttack, release: 0.12, cutoff: style.chordCutoff }))
    } else {
      const order = [0, 1, 2, 1, 0, 2, 1, 2]
      for (let s = 0; s < 16; s += 2) {
        const n = notes[order[(s / 2) % order.length] % notes.length] + (s >= 8 ? 12 : 0)
        voice(ctx, bus, { at: stepTime(p, bar, s), dur: p.step * 0.5, hz: freq(n), wave: style.chordWave, gain: 0.17, attack: 0.004, release: 0.45, cutoff: style.chordCutoff })
      }
    }
  }
}

function renderMelody(ctx: BaseAudioContext, p: Plan) {
  const { style } = p
  const bus = delayBus(ctx, ctx.destination, p.step * 3, 0.3, style.leadDelay)
  const pent = p.track.minor ? [0, 2, 3, 4, 6] : [0, 1, 2, 4, 5]
  const base = p.root + 12 * style.leadOctave - 12
  // A two-bar motif, repeated with a varied ending.
  const motif: { s: number; deg: number; len: number }[] = []
  for (let s = 0; s < 32; s += 2) {
    if (p.r() < style.leadDensity || s === 0) motif.push({ s, deg: pent[Math.floor(p.r() * pent.length)] + (p.r() < 0.25 ? 7 : 0), len: p.r() < 0.3 ? 4 : 2 })
  }
  const startBar = p.track.genre === 'Ambient' ? 1 : 2
  for (let bar = startBar; bar < BARS; bar += 2) {
    const varied = bar >= 6
    for (const m of motif) {
      const b = bar + Math.floor(m.s / 16)
      if (b >= BARS) continue
      const s = m.s % 16
      const deg = varied && m.s >= 24 ? m.deg + 2 : m.deg
      const n = base + p.scale[deg % 7] + 12 * Math.floor(deg / 7)
      voice(ctx, bus, { at: stepTime(p, b, s), dur: p.step * m.len * (style.leadWave === 'sine' ? 0.9 : 0.7), hz: freq(n), wave: style.leadWave, gain: style.leadWave === 'square' || style.leadWave === 'sawtooth' ? 0.1 : 0.22, attack: p.track.genre === 'Ambient' || p.track.genre === 'Cinematic' ? 0.15 : 0.01, release: 0.2, cutoff: style.leadWave === 'sine' ? 5000 : 2400 })
    }
  }
}

const RENDERERS: Record<StemId, (ctx: BaseAudioContext, p: Plan) => void> = {
  drums: renderDrums,
  bass: renderBass,
  chords: renderChords,
  melody: renderMelody,
}

/** Renders the four stems of a track, normalised so the full mix peaks near -1 dBFS. */
export async function renderStems(track: Track): Promise<StemBuffers> {
  const length = Math.ceil(trackSeconds(track) * SAMPLE_RATE)
  const ids = Object.keys(RENDERERS) as StemId[]
  const buffers = await Promise.all(
    ids.map((id) => {
      const ctx = new OfflineAudioContext(1, length, SAMPLE_RATE)
      RENDERERS[id](ctx, plan(track))
      return ctx.startRendering()
    }),
  )
  const mix = new Float32Array(length)
  for (const b of buffers) {
    const d = b.getChannelData(0)
    for (let i = 0; i < length; i++) mix[i] += d[i]
  }
  let peak = 0
  for (let i = 0; i < length; i++) peak = Math.max(peak, Math.abs(mix[i]))
  const scale = peak > 0 ? 0.88 / peak : 1
  for (const b of buffers) {
    const d = b.getChannelData(0)
    for (let i = 0; i < length; i++) d[i] *= scale
  }
  return Object.fromEntries(ids.map((id, i) => [id, buffers[i]])) as StemBuffers
}

/** Mixes the enabled stems into a 16-bit mono WAV. Clean out of the box: no watermark. */
export function encodeWav(stems: StemBuffers, enabled: Record<StemId, boolean>) {
  const first = stems.drums
  const length = first.length
  const mix = new Float32Array(length)
  for (const id of Object.keys(stems) as StemId[]) {
    if (!enabled[id]) continue
    const d = stems[id].getChannelData(0)
    for (let i = 0; i < length; i++) mix[i] += d[i]
  }
  const data = new DataView(new ArrayBuffer(44 + length * 2))
  const str = (o: number, s: string) => [...s].forEach((c, i) => data.setUint8(o + i, c.charCodeAt(0)))
  str(0, 'RIFF')
  data.setUint32(4, 36 + length * 2, true)
  str(8, 'WAVE')
  str(12, 'fmt ')
  data.setUint32(16, 16, true)
  data.setUint16(20, 1, true)
  data.setUint16(22, 1, true)
  data.setUint32(24, SAMPLE_RATE, true)
  data.setUint32(28, SAMPLE_RATE * 2, true)
  data.setUint16(32, 2, true)
  data.setUint16(34, 16, true)
  str(36, 'data')
  data.setUint32(40, length * 2, true)
  for (let i = 0; i < length; i++) data.setInt16(44 + i * 2, Math.max(-1, Math.min(1, mix[i])) * 0x7fff, true)
  return new Blob([data.buffer], { type: 'audio/wav' })
}

/** Deterministic waveform peaks for display, shaped like the arrangement (quiet intro, full body). */
export function peaks(track: Track, count = 96) {
  const r = rng(track.seed * 31 + 5)
  const out: number[] = []
  const intro = 2 / BARS
  for (let i = 0; i < count; i++) {
    const x = i / count
    const body = x < intro ? 0.35 + x * 1.2 : 0.62 + 0.18 * Math.sin(x * 9 + track.seed)
    const beat = 0.75 + 0.25 * Math.abs(Math.sin(i * 1.7))
    out.push(Math.max(0.08, Math.min(1, body * beat * (0.7 + r() * 0.45) * (0.7 + track.energy * 0.07))))
  }
  return out
}
