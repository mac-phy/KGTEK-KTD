import { Link } from 'react-router-dom'
import { ChevronRightIcon } from './Icons'

export interface Crumb {
  label: string
  to?: string
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-brand-charcoal/70">
        {items.map((c, i) => {
          const last = i === items.length - 1
          return (
            <li key={c.label} className="flex items-center gap-1.5">
              {c.to && !last ? (
                <Link to={c.to} className="transition-colors hover:text-brand-red">{c.label}</Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className={last ? 'font-semibold text-brand-black' : ''}>{c.label}</span>
              )}
              {!last && <ChevronRightIcon className="h-4 w-4 text-brand-charcoal/40" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
