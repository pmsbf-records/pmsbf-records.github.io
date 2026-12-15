import { Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState, type ReactNode } from 'react'

import { cx } from '../lib/cx'

export type AccordionItem = { id: string; title: ReactNode; body: ReactNode; meta?: ReactNode }

/** Hairline disclosure list with a plus that turns into a cross. */
export function Accordion({ items, defaultOpen, className, force }: { items: AccordionItem[]; defaultOpen?: string[]; className?: string; force?: 'hover' | 'focus' }) {
  const [open, setOpen] = useState<string[]>(defaultOpen ?? [])
  const base = useId()
  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]))
  return (
    <div className={cx('border-t border-line', className)}>
      {items.map((item, i) => {
        const isOpen = open.includes(item.id)
        const hid = `${base}-${i}-h`
        const pid = `${base}-${i}-p`
        return (
          <div key={item.id} className="border-b border-line">
            <h3 className="m-0">
              <button id={hid} type="button" aria-expanded={isOpen} aria-controls={pid} data-force={i === 0 ? force : undefined} onClick={() => toggle(item.id)} className="group flex min-h-16 w-full items-center justify-between gap-6 rounded-[var(--radius-xs)] py-4 text-left text-[1.05rem] font-medium text-ink">
                <span className="flex flex-col gap-1">
                  {item.meta && <span className="text-[0.78rem] font-normal text-muted">{item.meta}</span>}
                  <span className="group-hover:underline group-hover:underline-offset-4 group-data-[force=hover]:underline">{item.title}</span>
                </span>
                <span aria-hidden className={cx('round grid size-9 shrink-0 place-items-center rounded-full transition-[transform,background-color] duration-[var(--duration-base)] ease-[var(--ease-out-soft)]', isOpen ? 'rotate-45 bg-ink text-white' : 'bg-pill text-ink')}>
                  <Plus className="size-4" strokeWidth={2.25} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div id={pid} role="region" aria-labelledby={hid} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                  <div className="max-w-2xl pb-5 text-[0.975rem] leading-relaxed text-muted">{item.body}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
