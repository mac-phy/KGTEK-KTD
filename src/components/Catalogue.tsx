import { useMemo, useState } from 'react'
import { products } from '../data/products'
import type { Product } from '../data/types'
import { ProductCard } from './ProductCard'
import { SectionHeading } from './SectionHeading'
import { SearchIcon } from './Icons'

export type FilterKey = 'all' | 'ECOSYS' | 'TASKalfa' | 'Colour' | 'Monochrome'

export const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Products' },
  { key: 'ECOSYS', label: 'ECOSYS Series' },
  { key: 'TASKalfa', label: 'TASKalfa Series' },
  { key: 'Colour', label: 'Colour Printers' },
  { key: 'Monochrome', label: 'Monochrome Printers' },
]

const matchesFilter = (p: Product, f: FilterKey) =>
  f === 'all' ? true : f === 'ECOSYS' || f === 'TASKalfa' ? p.series === f : p.colour === f

export function Catalogue({ filter, onFilterChange }: { filter: FilterKey; onFilterChange: (f: FilterKey) => void }) {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/\s+/g, ' ')
    return products.filter(
      (p) => matchesFilter(p, filter) && (!q || p.name.toLowerCase().includes(q) || p.model.toLowerCase().includes(q)),
    )
  }, [filter, query])

  const reset = () => {
    setQuery('')
    onFilterChange('all')
  }

  return (
    <section id="catalogue" className="bg-brand-grey py-20 lg:py-24" aria-labelledby="catalogue-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="Product catalogue"
          title="Kyocera ECOSYS & TASKalfa multifunction printers"
          text="Browse our selected range, compare specifications and request a quotation for purchase or leasing."
        />
        <h2 id="catalogue-title" className="sr-only">Product catalogue</h2>

        <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter products" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={filter === f.key}
                onClick={() => onFilterChange(f.key)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline ${
                  filter === f.key
                    ? 'border-brand-red bg-brand-red text-white'
                    : 'border-brand-black/15 bg-white text-brand-black hover:border-brand-red hover:text-brand-red'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="product-search" className="sr-only">Search printer models</label>
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-charcoal/50" />
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search model, e.g. 3554ci"
              autoComplete="off"
              className="w-full rounded-lg border border-brand-black/15 bg-white py-3 pl-11 pr-4 text-sm text-brand-black placeholder:text-brand-charcoal/50 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
            />
          </div>
        </div>

        <p className="mt-6 text-sm text-brand-charcoal/70" role="status" aria-live="polite">
          Showing {results.length} of {products.length} printers
        </p>

        {results.length > 0 ? (
          <div className="mt-6 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-brand-black/20 bg-white px-6 py-16 text-center">
            <h3 className="text-xl font-bold">No printers match your search</h3>
            <p className="mx-auto mt-2 max-w-md text-brand-charcoal">
              Try a different model name or clear the filters to see the full range.
            </p>
            <button type="button" onClick={reset} className="btn-red mt-6">Clear search &amp; filters</button>
          </div>
        )}
      </div>
    </section>
  )
}
