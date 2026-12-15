import { cx } from '../lib/cx'

/** Three bouncing bars shown on the playing track. Static when paused or with reduced motion. */
export function Equalizer({ playing, className }: { playing: boolean; className?: string }) {
  return (
    <span aria-hidden className={cx('inline-flex h-3.5 items-end gap-[2px]', className)}>
      {[0, 0.25, 0.5].map((d) => (
        <span key={d} className={cx('w-[3px] origin-bottom rounded-full bg-current', playing ? 'h-full animate-eq' : 'h-1.5')} style={{ animationDelay: `${-d}s` }} />
      ))}
    </span>
  )
}
