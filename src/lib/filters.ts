import { BROWSE, GENRES, MOODS, TRACKS, type Track } from '../content'

export type Filters = { q: string; genres: string[]; moods: string[]; tempo: string; length: string; sort: string; liked: boolean }

const list = (v: string | null, allowed: readonly string[]) => (v ? v.split(',').filter((x) => allowed.includes(x)) : [])

export function readFilters(p: URLSearchParams): Filters {
  const tempo = p.get('tempo') ?? 'any'
  const length = p.get('length') ?? 'any'
  const sort = p.get('sort') ?? 'popular'
  return {
    q: p.get('q') ?? '',
    genres: list(p.get('genre'), GENRES),
    moods: list(p.get('mood'), MOODS),
    tempo: BROWSE.tempos.some((t) => t.id === tempo) ? tempo : 'any',
    length: BROWSE.lengths.some((t) => t.id === length) ? length : 'any',
    sort: BROWSE.sorts.some((s) => s.id === sort) ? sort : 'popular',
    liked: p.get('liked') === '1',
  }
}

export function writeFilters(f: Filters) {
  const p = new URLSearchParams()
  if (f.q) p.set('q', f.q)
  if (f.genres.length) p.set('genre', f.genres.join(','))
  if (f.moods.length) p.set('mood', f.moods.join(','))
  if (f.tempo !== 'any') p.set('tempo', f.tempo)
  if (f.length !== 'any') p.set('length', f.length)
  if (f.sort !== 'popular') p.set('sort', f.sort)
  if (f.liked) p.set('liked', '1')
  return p
}

export const activeCount = (f: Filters) => f.genres.length + f.moods.length + (f.tempo !== 'any' ? 1 : 0) + (f.length !== 'any' ? 1 : 0) + (f.liked ? 1 : 0)

export function applyFilters(f: Filters, likes: string[]): Track[] {
  const q = f.q.trim().toLowerCase()
  const tempo = BROWSE.tempos.find((t) => t.id === f.tempo)!
  const len = BROWSE.lengths.find((t) => t.id === f.length)!
  const out = TRACKS.filter((t) => {
    if (q && ![t.title, t.artist, t.release, t.genre, ...t.moods].some((s) => s.toLowerCase().includes(q))) return false
    if (f.genres.length && !f.genres.includes(t.genre)) return false
    if (f.moods.length && !f.moods.some((m) => (t.moods as string[]).includes(m))) return false
    if (t.bpm < tempo.min || t.bpm > tempo.max) return false
    if (t.length < len.min || t.length > len.max) return false
    if (f.liked && !likes.includes(t.id)) return false
    return true
  })
  const by: Record<string, (a: Track, b: Track) => number> = {
    popular: (a, b) => b.plays - a.plays,
    newest: (a, b) => b.added.localeCompare(a.added),
    'bpm-asc': (a, b) => a.bpm - b.bpm,
    'bpm-desc': (a, b) => b.bpm - a.bpm,
    length: (a, b) => a.length - b.length,
  }
  return out.sort(by[f.sort])
}
