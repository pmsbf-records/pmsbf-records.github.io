import { LoaderCircle } from 'lucide-react'
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/cx'

export type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'inverse' | 'danger'
export type Size = 'sm' | 'md' | 'lg'
export type Force = 'hover' | 'focus' | 'pressed'

// `data-force` pins a state for the style guide; the selectors mirror :hover / :active.
const base =
  'round relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-[-0.005em] transition-[background-color,color,border-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:scale-[0.97] data-[force=pressed]:scale-[0.97] disabled:pointer-events-none disabled:opacity-40'

export const variants: Record<Variant, string> = {
  primary: 'bg-ink text-white hover:bg-ink-2 data-[force=hover]:bg-ink-2 data-[force=pressed]:bg-ink-2',
  secondary: 'bg-pill text-ink hover:bg-pill-hover data-[force=hover]:bg-pill-hover data-[force=pressed]:bg-pill-hover',
  outline: 'border border-line bg-surface text-ink hover:border-ink data-[force=hover]:border-ink',
  ghost: 'text-ink hover:bg-black/[0.06] data-[force=hover]:bg-black/[0.06] data-[force=pressed]:bg-black/[0.09]',
  inverse: 'bg-white text-ink hover:bg-[#e9e9e4] data-[force=hover]:bg-[#e9e9e4]',
  danger: 'border border-[#efc3bf] bg-surface text-danger hover:bg-danger-soft data-[force=hover]:bg-danger-soft',
}

export const sizes: Record<Size, string> = {
  sm: 'h-10 px-4 text-[0.875rem]',
  md: 'h-12 px-5.5 text-[0.95rem]',
  lg: 'h-14 px-6.5 text-[1.0625rem]',
}

type Common = { variant?: Variant; size?: Size; icon?: ReactNode; force?: Force }
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & Common & { loading?: boolean }

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({ variant = 'primary', size = 'md', loading, icon, className, children, disabled, force, type = 'button', ...rest }, ref) {
  return (
    <button ref={ref} type={type} data-force={force} disabled={disabled || loading} aria-busy={loading || undefined} className={cx(base, variants[variant], sizes[size], className)} {...rest}>
      {loading ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : icon}
      {children}
    </button>
  )
})

export function ButtonLink({ variant = 'primary', size = 'md', className, children, icon, force, ...rest }: LinkProps & Common) {
  return (
    <Link data-force={force} className={cx(base, variants[variant], sizes[size], className)} {...rest}>
      {icon}
      {children}
    </Link>
  )
}

type IconTone = 'ghost' | 'soft' | 'solid' | 'outline'
const tones: Record<IconTone, string> = {
  ghost: 'text-ink hover:bg-black/[0.06] data-[force=hover]:bg-black/[0.06]',
  soft: 'bg-pill text-ink hover:bg-pill-hover data-[force=hover]:bg-pill-hover',
  solid: 'bg-ink text-white hover:bg-ink-2 data-[force=hover]:bg-ink-2',
  outline: 'border border-line bg-surface text-ink hover:border-ink data-[force=hover]:border-ink',
}

export const IconButton = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { 'aria-label': string; tone?: IconTone; force?: Force; size?: 'sm' | 'md' }>(function IconButton({ className, tone = 'ghost', size = 'md', force, type = 'button', ...rest }, ref) {
  return (
    <button
      ref={ref}
      type={type}
      data-force={force}
      className={cx(
        'round inline-grid shrink-0 place-items-center rounded-full transition-[background-color,border-color,transform] duration-[var(--duration-fast)] active:scale-95 disabled:pointer-events-none disabled:opacity-35 data-[force=pressed]:scale-95',
        size === 'md' ? 'size-10' : 'size-9',
        tones[tone],
        className,
      )}
      {...rest}
    />
  )
})
