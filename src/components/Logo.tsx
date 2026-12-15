import { Link } from 'react-router'

import { SITE } from '../content'
import { cx } from '../lib/cx'

/** PMSBF mark: a record with four bars cut out of it, a label stamp. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cx('size-8', className)}>
      <circle cx="16" cy="16" r="16" fill="currentColor" />
      <g fill="var(--color-page)">
        <rect x="8" y="13" width="2.6" height="6" rx="1.3" />
        <rect x="12.6" y="9.4" width="2.6" height="13.2" rx="1.3" />
        <rect x="17.2" y="6.8" width="2.6" height="18.4" rx="1.3" />
        <rect x="21.8" y="11" width="2.6" height="10" rx="1.3" />
      </g>
    </svg>
  )
}

export function Logo({ withName = false, className }: { withName?: boolean; className?: string }) {
  return (
    <Link to="/" aria-label={`${SITE.name} home`} className={cx('inline-flex min-h-10 min-w-10 items-center justify-center gap-2.5 rounded-[12px] text-ink', className)}>
      <LogoMark />
      {withName && (
        <span className="text-[1.1rem] leading-none font-semibold tracking-[-0.02em]">
          {SITE.short}
          <span className="ml-1 hidden font-medium text-muted sm:inline">Records</span>
        </span>
      )}
    </Link>
  )
}
