import { Link } from 'react-router'

import { FOOTER, SITE } from '../content'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-14 sm:px-8 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo withName />
          <p className="mt-4 max-w-xs text-[0.925rem] text-muted">{FOOTER.blurb}</p>
        </div>
        {FOOTER.columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="text-[0.9rem] font-semibold">{c.title}</h2>
            <ul className="mt-3 flex flex-col">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="inline-flex min-h-10 items-center rounded-[4px] text-[0.925rem] text-muted hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-4 pb-10 text-[0.85rem] text-muted sm:flex-row sm:justify-between sm:px-8">
        <p>
          © {SITE.year} {SITE.name}. {FOOTER.legal}
        </p>
        <p>
          <a href={`mailto:${SITE.email}`} className="rounded-[4px] hover:text-ink">
            {SITE.email}
          </a>
        </p>
      </div>
    </footer>
  )
}
