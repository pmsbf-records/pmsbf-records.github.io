import { ChevronDown, Menu as MenuIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router'

import { NAV } from '../content'
import { cx } from '../lib/cx'
import { ButtonLink, IconButton } from './Button'
import { Logo } from './Logo'
import { Menu } from './Menu'
import { Drawer } from './Overlay'

const item = 'round inline-flex h-10 items-center gap-1 rounded-full px-3.5 text-[0.95rem] font-medium tracking-[-0.01em] text-ink transition-colors hover:bg-black/[0.05] aria-expanded:bg-black/[0.06]'

export function Nav() {
  const [drawer, setDrawer] = useState(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  useEffect(() => setDrawer(false), [pathname])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-[2.85%] sm:pt-4">
      <nav aria-label="Main" className="round mx-auto flex h-[60px] max-w-[1500px] items-center justify-between rounded-full bg-surface pr-2 pl-4 shadow-[0_1px_2px_rgb(0_0_0/0.03)] sm:h-[68px] sm:pr-3 sm:pl-5">
        <div className="flex items-center gap-4 xl:gap-6">
          <Logo withName />
          <ul className="hidden items-center gap-1 lg:flex xl:gap-3">
            {NAV.map((n) =>
              n.menu ? (
                <li key={n.label}>
                  <Menu
                    label={n.label}
                    width="w-80"
                    items={n.menu.map((m) => ({ id: m.to, label: m.label, description: m.description, onSelect: () => navigate(m.to) }))}
                    trigger={({ props }) => (
                      <button type="button" className={item} {...props}>
                        {n.label}
                        <ChevronDown aria-hidden className="size-3.5 opacity-60" />
                      </button>
                    )}
                  />
                </li>
              ) : (
                <li key={n.label}>
                  <NavLink to={n.to!} end className={({ isActive }) => cx(item, isActive && 'bg-black/[0.06]')}>
                    {n.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </div>
        <div className="flex items-center gap-2">
          <ButtonLink to="/demos" size="sm" className="h-11 px-5 text-[0.95rem]">
            <span className="sm:hidden">Demo</span>
            <span className="hidden sm:inline">Send a demo</span>
          </ButtonLink>
          <IconButton aria-label="Open menu" aria-expanded={drawer} tone="soft" className="lg:hidden" onClick={() => setDrawer(true)}>
            <MenuIcon aria-hidden className="size-5" />
          </IconButton>
        </div>
      </nav>
      <Drawer open={drawer} onClose={() => setDrawer(false)} label="Menu">
        <nav aria-label="Mobile" className="mt-2 flex flex-col gap-6">
          {NAV.map((n) => (
            <div key={n.label}>
              {n.menu ? (
                <>
                  <p className="mb-1 px-3 text-[0.85rem] font-medium text-muted">{n.label}</p>
                  <ul>
                    {n.menu.map((m) => (
                      <li key={m.to}>
                        <Link to={m.to} className="flex min-h-12 items-center rounded-[var(--radius-sm)] px-3 text-[1.15rem] font-medium hover:bg-sand">
                          {m.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link to={n.to!} className="flex min-h-12 items-center rounded-[var(--radius-sm)] px-3 text-[1.15rem] font-medium hover:bg-sand">
                  {n.label}
                </Link>
              )}
            </div>
          ))}
          <div className="flex flex-col gap-2 border-t border-line pt-5">
            <ButtonLink to="/demos" onClick={() => setDrawer(false)}>
              Send a demo
            </ButtonLink>
          </div>
        </nav>
      </Drawer>
    </header>
  )
}
