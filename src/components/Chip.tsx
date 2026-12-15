import { Check } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

import { cx } from '../lib/cx'

/** Toggleable filter pill. */
export function Chip({ selected, children, className, force, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean; force?: 'hover' | 'focus' | 'pressed' }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      data-force={force}
      className={cx(
        'round inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-[0.875rem] font-medium transition-[background-color,border-color,color] duration-[var(--duration-fast)] active:scale-[0.97] disabled:opacity-40 data-[force=pressed]:scale-[0.97]',
        selected ? 'border-ink bg-ink text-white' : 'border-line bg-surface text-ink hover:border-ink data-[force=hover]:border-ink',
        className,
      )}
      {...rest}
    >
      {selected && <Check aria-hidden className="size-3.5" strokeWidth={2.75} />}
      {children}
    </button>
  )
}

/** Static label. */
export function Tag({ children, tone = 'line', className }: { children: ReactNode; tone?: 'line' | 'pill' | 'ink' | 'success'; className?: string }) {
  return (
    <span
      className={cx(
        'round inline-flex h-6 items-center rounded-full px-2.5 text-[0.75rem] font-medium whitespace-nowrap',
        tone === 'line' && 'border border-line text-muted',
        tone === 'pill' && 'bg-pill text-ink',
        tone === 'ink' && 'bg-ink text-white',
        tone === 'success' && 'bg-[#dcefe3] text-success',
        className,
      )}
    >
      {children}
    </span>
  )
}
