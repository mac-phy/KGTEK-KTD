import { Link } from 'react-router-dom'
import { ProductImage } from './ProductImage'
import { ArrowRightIcon } from './Icons'
import { products } from '../data/products'
import { quoteUrl } from '../lib/whatsapp'

export function Hero() {
  const featured = products.find((p) => p.slug === 'taskalfa-3554ci') ?? products[0]

  return (
    <section className="relative overflow-hidden bg-brand-grey">
      {/* decorative corporate shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-brand-red/[0.07]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-brand-black/[0.04]" />

      <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
        <div>
          <p className="section-eyebrow">Kyocera printer sales &amp; leasing</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
            Intelligent Printing Solutions for <span className="text-brand-red">Modern Businesses</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-charcoal">
            Explore our range of Kyocera multifunction printers designed to improve productivity, simplify document
            workflows and support efficient business operations.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#catalogue" className="btn-red px-7 py-3.5 text-base">
              Explore Products <ArrowRightIcon className="h-5 w-5" />
            </a>
            <a href={quoteUrl()} target="_blank" rel="noopener noreferrer" className="btn-outline px-7 py-3.5 text-base">
              Request a Quote
            </a>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-xl">
          <div aria-hidden="true" className="absolute -bottom-4 -left-4 h-full w-full rounded-3xl bg-brand-red" />
          <div className="relative rounded-3xl bg-white p-4 shadow-lift sm:p-6">
            <ProductImage product={featured} eager padded={false} className="aspect-square w-full" />
            <figcaption className="mt-3 flex items-center justify-between gap-4 border-t border-brand-black/5 pt-4 text-sm">
              <span>
                <span className="block font-display text-base font-bold text-brand-black">{featured.name}</span>
                <span className="text-brand-charcoal/70">{featured.category}</span>
              </span>
              <Link to={`/products/${featured.slug}`} className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-red hover:underline">
                View <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  )
}
