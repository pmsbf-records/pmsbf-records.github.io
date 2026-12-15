import type { Track } from '../content'
import { rng } from '../audio/synth'
import { cx } from '../lib/cx'

const PALETTES = [
  ['#1f3a2e', '#e8c07a'],
  ['#2b2d6e', '#f29e7c'],
  ['#4a1f2b', '#f2d5c4'],
  ['#0f3b4a', '#9fe0d0'],
  ['#3d2c1e', '#f0b04a'],
  ['#232323', '#ff6a3d'],
  ['#5a3d7a', '#f6c8e4'],
  ['#163b6b', '#cfe3ff'],
  ['#6b2f1a', '#ffd9a1'],
  ['#2e4a1f', '#e4f0a8'],
]

/** Generated artwork: a seeded two-colour composition, so every track has its own cover without images. */
export function Cover({ track, className, rounded = 'rounded-[var(--radius-xs)]' }: { track: Pick<Track, 'seed' | 'title'>; className?: string; rounded?: string }) {
  const r = rng(track.seed * 17 + 3)
  const [bg, fg] = PALETTES[Math.floor(r() * PALETTES.length)]
  const kind = Math.floor(r() * 4)
  const cx1 = 20 + r() * 60
  const cy1 = 20 + r() * 60
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cx('block shrink-0 overflow-hidden', rounded, className)} preserveAspectRatio="xMidYMid slice">
      <rect width="100" height="100" fill={bg} />
      {kind === 0 && <circle cx={cx1} cy={cy1} r={26 + r() * 14} fill={fg} />}
      {kind === 1 && Array.from({ length: 6 }, (_, i) => <rect key={i} x={0} y={i * 18 - 4} width="100" height={6 + i} fill={fg} opacity={0.35 + i * 0.1} />)}
      {kind === 2 && (
        <>
          <path d={`M0 100 Q ${cx1} ${cy1 - 40} 100 ${30 + r() * 40} L100 100 Z`} fill={fg} />
          <circle cx={100 - cx1} cy={24} r={9} fill={fg} opacity={0.8} />
        </>
      )}
      {kind === 3 && (
        <>
          <rect x={cx1 - 30} y={cy1 - 30} width="46" height="46" fill={fg} transform={`rotate(${Math.round(r() * 40)} ${cx1} ${cy1})`} />
          <circle cx={100 - cx1 / 2} cy={100 - cy1 / 2} r={14} fill="none" stroke={fg} strokeWidth={4} />
        </>
      )}
    </svg>
  )
}
