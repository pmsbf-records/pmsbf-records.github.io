import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState, type ReactElement, type ReactNode } from 'react'

import { cx } from '../lib/cx'

export type MenuItem = { id: string; label: ReactNode; description?: ReactNode; icon?: ReactNode; onSelect: () => void; disabled?: boolean; checked?: boolean; keepOpen?: boolean }

/**
 * Disclosure menu: a trigger button and a popover list. Arrow keys move,
 * Home/End jump, Escape closes and returns focus, clicking outside closes.
 */
export function Menu({ trigger, items, label, align = 'start', width = 'w-64', header, footer, forceOpen, placement = 'bottom' }: { trigger: (p: { open: boolean; props: Record<string, unknown> }) => ReactElement; items: MenuItem[]; label: string; align?: 'start' | 'end'; width?: string; header?: ReactNode; footer?: ReactNode; forceOpen?: boolean; placement?: 'top' | 'bottom' }) {
  const [open, setOpenState] = useState(!!forceOpen)
  const id = useId()
  const wrap = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const setOpen = (v: boolean) => !forceOpen && setOpenState(v)

  useEffect(() => {
    if (!open || forceOpen) return
    const onDown = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setOpen(false)
        btn.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey, true)
    }
  })

  const focusItem = (dir: 1 | -1 | 'first' | 'last') => {
    const els = Array.from(list.current?.querySelectorAll<HTMLElement>('[role=menuitem]:not([disabled]),[role=menuitemcheckbox]:not([disabled])') ?? [])
    if (!els.length) return
    const i = els.indexOf(document.activeElement as HTMLElement)
    const n = dir === 'first' ? 0 : dir === 'last' ? els.length - 1 : (i + dir + els.length) % els.length
    els[n].focus()
  }

  useEffect(() => {
    if (open && !forceOpen) requestAnimationFrame(() => focusItem('first'))
  }, [open, forceOpen])

  const props = {
    ref: btn,
    'aria-haspopup': 'menu',
    'aria-expanded': open,
    'aria-controls': open ? id : undefined,
    onClick: () => setOpen(!open),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowDown' && !open) {
        e.preventDefault()
        setOpen(true)
      }
    },
  }

  return (
    <div ref={wrap} className="relative">
      {trigger({ open, props })}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={list}
            id={id}
            role="menu"
            aria-label={label}
            initial={{ opacity: 0, y: placement === 'top' ? 6 : -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') (e.preventDefault(), focusItem(1))
              else if (e.key === 'ArrowUp') (e.preventDefault(), focusItem(-1))
              else if (e.key === 'Home') (e.preventDefault(), focusItem('first'))
              else if (e.key === 'End') (e.preventDefault(), focusItem('last'))
              else if (e.key === 'Tab') setOpen(false)
            }}
            className={cx('absolute z-[70]', placement === 'top' ? 'bottom-[calc(100%+8px)]' : 'top-[calc(100%+8px)]', ' max-h-[min(70svh,440px)] overflow-y-auto rounded-[var(--radius-md)] bg-surface p-1.5 shadow-[var(--shadow-float)] ring-1 ring-black/5', align === 'end' ? 'right-0' : 'left-0', width)}
          >
            {header}
            {items.map((it) => (
              <button
                key={it.id}
                type="button"
                role={it.checked === undefined ? 'menuitem' : 'menuitemcheckbox'}
                aria-checked={it.checked}
                disabled={it.disabled}
                tabIndex={-1}
                onClick={() => {
                  it.onSelect()
                  if (it.keepOpen) return
                  setOpen(false)
                  btn.current?.focus()
                }}
                className="flex min-h-11 w-full items-start gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-left text-[0.925rem] text-ink outline-none hover:bg-sand focus-visible:bg-sand focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink disabled:opacity-40"
              >
                {it.icon && <span className="mt-0.5 shrink-0 text-muted">{it.icon}</span>}
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{it.label}</span>
                  {it.description && <span className="mt-0.5 block text-[0.8rem] text-muted">{it.description}</span>}
                </span>
              </button>
            ))}
            {footer}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
