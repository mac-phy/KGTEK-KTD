import { Link } from 'react-router-dom'
import type { Product } from '../data/types'
import { ProductImage } from './ProductImage'
import { quoteUrl } from '../lib/whatsapp'

export function ProductCard({ product }: { product: Product }) {
  const isColour = product.colour === 'Colour'
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-black/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link to={`/products/${product.slug}`} aria-label={`View details for ${product.name}`} className="block border-b border-brand-black/5">
        <ProductImage product={product} className="aspect-[4/3] w-full" />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-brand-black px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
            {product.series} Series
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
              isColour ? 'bg-brand-red/10 text-brand-red' : 'bg-brand-grey text-brand-charcoal'
            }`}
          >
            {product.colour}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold leading-snug">
          <Link to={`/products/${product.slug}`} className="hover:text-brand-red">{product.name}</Link>
        </h3>
        <p className="mt-1 text-sm font-medium text-brand-charcoal/70">{product.category}</p>
        <p className="mt-3 text-sm leading-relaxed text-brand-charcoal">{product.shortDescription}</p>

        <dl className="mt-5 divide-y divide-brand-black/5 border-y border-brand-black/5 text-sm">
          {product.highlights.map((h) => (
            <div key={h.label} className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="text-brand-charcoal/65">{h.label}</dt>
              <dd className="text-right font-semibold text-brand-black">{h.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
          <Link to={`/products/${product.slug}`} className="btn-outline !px-3">View Details</Link>
          <a href={quoteUrl(product.name)} target="_blank" rel="noopener noreferrer" className="btn-red !px-3">
            Request Quote
          </a>
        </div>
      </div>
    </article>
  )
}
