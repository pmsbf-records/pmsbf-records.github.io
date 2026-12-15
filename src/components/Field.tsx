import { Check, ChevronDown, Search, X } from 'lucide-react'
import { forwardRef, useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'

import { cx } from '../lib/cx'

type Wrap = { label: string; hint?: string; error?: string; className?: string; optional?: boolean; hideLabel?: boolean }
type Force = { force?: 'hover' | 'focus' }

const control =
  'w-full rounded-[var(--radius-sm)] border bg-surface px-3.5 text-[0.95rem] text-ink placeholder:text-[#7a7a73] transition-[border-color,box-shadow] duration-[var(--duration-fast)] hover:border-[#a9a9a1] focus:outline-none focus:ring-3 focus:ring-ink/25 disabled:bg-sand disabled:text-muted data-[force=hover]:border-[#a9a9a1] data-[force=focus]:border-ink data-[force=focus]:ring-3 data-[force=focus]:ring-ink/25'

function Shell({ id, label, hint, error, className, optional, hideLabel, children }: Wrap & { id: string; children: ReactNode }) {
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className={cx('text-[0.85rem] font-medium text-ink', hideLabel && 'sr-only')}>
        {label}
        {optional && <span className="ml-1 font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-e`} className="text-[0.8rem] font-medium text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-h`} className="text-[0.8rem] text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

const described = (id: string, error?: string, hint?: string) => (error ? `${id}-e` : hint ? `${id}-h` : undefined)
const border = (error?: string) => (error ? 'border-danger focus:border-danger' : 'border-line focus:border-ink')

export const Input = forwardRef<HTMLInputElement, Wrap & Force & InputHTMLAttributes<HTMLInputElement>>(function Input({ label, hint, error, className, optional, hideLabel, force, ...rest }, ref) {
  const id = useId()
  return (
    <Shell {...{ id, label, hint, error, className, optional, hideLabel }}>
      <input ref={ref} id={id} data-force={force} aria-invalid={!!error || undefined} aria-describedby={described(id, error, hint)} className={cx(control, 'h-12', border(error))} {...rest} />
    </Shell>
  )
})

export function Textarea({ label, hint, error, className, optional, ...rest }: Wrap & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId()
  return (
    <Shell {...{ id, label, hint, error, className, optional }}>
      <textarea id={id} aria-invalid={!!error || undefined} aria-describedby={described(id, error, hint)} className={cx(control, 'min-h-28 py-3', border(error))} {...rest} />
    </Shell>
  )
}

export function Select({ label, hint, error, className, optional, hideLabel, children, force, ...rest }: Wrap & Force & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId()
  return (
    <Shell {...{ id, label, hint, error, className, optional, hideLabel }}>
      <div className="relative">
        <select id={id} data-force={force} aria-invalid={!!error || undefined} aria-describedby={described(id, error, hint)} className={cx(control, 'h-12 cursor-pointer appearance-none pr-10', border(error))} {...rest}>
          {children}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" />
      </div>
    </Shell>
  )
}

/** Pill search field with a clear button. */
export function SearchField({ label, value, onChange, className, placeholder, force }: { label: string; value: string; onChange: (v: string) => void; className?: string; placeholder?: string } & Force) {
  const id = useId()
  return (
    <div className={cx('relative', className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4.5 size-[18px] -translate-y-1/2 text-muted" />
      <input
        id={id}
        type="search"
        value={value}
        data-force={force}
        placeholder={placeholder ?? label}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Escape' && value && (e.stopPropagation(), onChange(''))}
        className={cx(control, 'round h-12 rounded-full border-transparent bg-surface pr-12 pl-12 shadow-[0_0_0_1px_var(--color-line-soft)] focus:border-ink')}
      />
      {value && (
        <button type="button" aria-label="Clear search" onClick={() => onChange('')} className="round absolute top-1/2 right-1 grid size-10 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-black/[0.06] hover:text-ink">
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}

export function Checkbox({ label, className, children, ...rest }: { label?: string; className?: string; children?: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <label htmlFor={id} className={cx('group flex min-h-10 cursor-pointer items-center gap-3 text-[0.925rem] text-ink', className)}>
      <span className="relative grid size-5 shrink-0 place-items-center">
        <input id={id} type="checkbox" className="peer absolute inset-0 cursor-pointer appearance-none rounded-[6px] border border-[#9b9b93] bg-surface transition-colors checked:border-ink checked:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-50" {...rest} />
        <Check aria-hidden className="pointer-events-none relative size-3.5 text-white opacity-0 peer-checked:opacity-100" strokeWidth={3} />
      </span>
      <span>{children ?? label}</span>
    </label>
  )
}

export function FormError({ children }: { children?: ReactNode }) {
  if (!children) return null
  return (
    <div role="alert" className="rounded-[var(--radius-sm)] border border-[#efc3bf] bg-danger-soft px-4 py-3 text-[0.9rem] font-medium text-danger">
      {children}
    </div>
  )
}
