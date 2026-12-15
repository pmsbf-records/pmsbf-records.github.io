import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function Container({ children, className, wide }: { children: ReactNode; className?: string; wide?: boolean }) {
  return <div className={cx('mx-auto w-full px-4 sm:px-8', wide ? 'max-w-[1500px]' : 'max-w-[1240px]', className)}>{children}</div>
}

export function PageHeader({ eyebrow, title, lead, children, className }: { eyebrow?: ReactNode; title: ReactNode; lead?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <header className={cx('pt-32 pb-8 sm:pt-40 sm:pb-10', className)}>
      {eyebrow && <p className="mb-3 text-[0.9rem] font-medium text-muted">{eyebrow}</p>}
      <h1 className="font-display text-[2.6rem] leading-[1.04] font-semibold sm:text-[4rem]">{title}</h1>
      {lead && <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-muted">{lead}</p>}
      {children}
    </header>
  )
}

export function SectionHeading({ title, lead, action, id, className }: { title: ReactNode; lead?: ReactNode; action?: ReactNode; id?: string; className?: string }) {
  return (
    <div className={cx('flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div>
        <h2 id={id} className="font-display text-[2rem] leading-[1.08] font-semibold sm:text-[2.75rem]">
          {title}
        </h2>
        {lead && <p className="mt-3 max-w-xl text-[1rem] text-muted">{lead}</p>}
      </div>
      {action}
    </div>
  )
}

export function EmptyState({ icon, title, body, action, className }: { icon?: ReactNode; title: ReactNode; body?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cx('flex flex-col items-center rounded-[var(--radius-lg)] border border-dashed border-line px-6 py-14 text-center', className)}>
      {icon && <div className="round mb-4 grid size-12 place-items-center rounded-full bg-pill text-ink">{icon}</div>}
      <p className="text-[1.1rem] font-semibold">{title}</p>
      {body && <p className="mt-1.5 max-w-sm text-[0.925rem] text-muted">{body}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cx('skeleton rounded-[var(--radius-sm)]', className)} />
}

export function Stat({ value, label }: { value: ReactNode; label: ReactNode }) {
  return (
    <div>
      <p className="font-display text-[3rem] leading-none font-semibold sm:text-[4rem]">{value}</p>
      <p className="mt-2 text-[0.95rem] text-muted">{label}</p>
    </div>
  )
}

/** The reference's small black square list marker. */
export function Square({ className }: { className?: string }) {
  return <span aria-hidden className={cx('inline-block size-[7px] shrink-0 bg-ink', className)} />
}
