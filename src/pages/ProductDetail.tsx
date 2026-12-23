import { Link, useParams } from 'react-router-dom'
import { getProduct, products } from '../data/products'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { ProductImage } from '../components/ProductImage'
import { ProductCard } from '../components/ProductCard'
import { CheckIcon, ExternalIcon } from '../components/Icons'
import { leasingUrl, quoteUrl } from '../lib/whatsapp'
import NotFound from './NotFound'

function FeatureList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-xl font-bold">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((t) => (
          <li key={t} className="flex gap-3 text-brand-charcoal">
            <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
            <span className="leading-relaxed">{t}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProduct(slug)

  if (!product) return <NotFound what="product" />

  const related = products.filter((p) => p.series === product.series && p.slug !== product.slug).slice(0, 3)

  return (
    <>
      <div className="border-b border-brand-black/10 bg-brand-grey">
        <div className="container-x py-4">
          <Breadcrumbs
            items={[
              { label: 'Products', to: '/products#catalogue' },
              { label: `${product.series} Series`, to: `/products?series=${product.series}#catalogue` },
              { label: product.model },
            ]}
          />
        </div>
      </div>

      {/* Overview */}
      <section className="container-x grid gap-10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-3xl border border-brand-black/10 bg-white shadow-card">
            <ProductImage product={product} eager padded className="aspect-square w-full" />
          </div>
        </div>

        <div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-brand-black px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">{product.series} Series</span>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${product.colour === 'Colour' ? 'bg-brand-red/10 text-brand-red' : 'bg-brand-grey text-brand-charcoal'}`}>
              {product.colour}
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">{product.name}</h1>
          <p className="mt-1 text-lg font-medium text-brand-charcoal/70">{product.category}</p>

          <h2 className="mt-8 text-xl font-bold">Product overview</h2>
          <p className="mt-3 leading-relaxed text-brand-charcoal">{product.overview}</p>

          <dl className="mt-8 grid gap-3 sm:grid-cols-3">
            {product.highlights.map((h) => (
              <div key={h.label} className="rounded-xl border border-brand-black/10 bg-brand-grey p-4">
                <dt className="text-xs font-semibold uppercase tracking-wider text-brand-charcoal/60">{h.label}</dt>
                <dd className="mt-1 font-display text-base font-bold text-brand-black">{h.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={quoteUrl(product.name)} target="_blank" rel="noopener noreferrer" className="btn-red px-6">Request a Quote</a>
            <a href={leasingUrl(product.name)} target="_blank" rel="noopener noreferrer" className="btn-dark px-6">Enquire About Leasing</a>
            <Link to={`/contact?product=${product.slug}`} className="btn-outline px-6">Contact Us</Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-brand-grey py-16" aria-labelledby="features-title">
        <div className="container-x grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          <h2 id="features-title" className="sr-only">Product features</h2>
          <FeatureList title="Key features" items={product.keyFeatures} />
          <FeatureList title="Standard features" items={product.standardFeatures} />
          <FeatureList title="Optional accessories" items={product.optionalAccessories} />
        </div>
      </section>

      {/* Specs */}
      <section className="container-x py-16" aria-labelledby="specs-title">
        <h2 id="specs-title" className="text-2xl font-extrabold sm:text-3xl">Technical specifications</h2>
        <p className="mt-2 max-w-2xl text-brand-charcoal">
          Printing, scanning, paper handling and connectivity details for the {product.model}.
        </p>

        <div className="mt-8 space-y-8">
          {product.specGroups.map((g) => (
            <div key={g.title} className="overflow-hidden rounded-2xl border border-brand-black/10 shadow-card">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="bg-brand-black px-5 py-3 text-left font-display text-base font-bold text-white">{g.title}</caption>
                <tbody className="divide-y divide-brand-black/10">
                  {g.rows.map((r) => (
                    <tr key={r.label} className="odd:bg-white even:bg-brand-grey/60">
                      <th scope="row" className="w-2/5 px-5 py-3.5 align-top font-semibold text-brand-black sm:w-1/3">{r.label}</th>
                      <td className="px-5 py-3.5 align-top text-brand-charcoal">{r.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-brand-charcoal/70">
          Specifications are compiled from official Kyocera documentation and are subject to change without notice by the
          manufacturer. Please confirm the exact configuration and availability with KG TEK LTD when requesting a quotation.
        </p>
        <details className="mt-3 text-xs text-brand-charcoal/70">
          <summary className="cursor-pointer font-semibold text-brand-charcoal hover:text-brand-red">Official Kyocera sources</summary>
          <ul className="mt-2 space-y-1.5">
            {product.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand-red hover:underline">
                  {s.label} <ExternalIcon className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </details>
      </section>

      {/* Sales & leasing enquiry */}
      <section className="bg-brand-black py-16 text-white" aria-labelledby="enquiry-title">
        <div className="container-x">
          <h2 id="enquiry-title" className="text-2xl font-extrabold !text-white sm:text-3xl">Buy or lease the {product.model}</h2>
          <p className="mt-2 max-w-2xl text-white/70">Choose how you would like to enquire. Your WhatsApp message is pre-filled with this printer’s model name.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-7">
              <h3 className="text-xl font-bold !text-white">Purchase enquiry</h3>
              <p className="mt-2 text-white/70">Ask for a quotation and availability for the {product.name}.</p>
              <a href={quoteUrl(product.name)} target="_blank" rel="noopener noreferrer" className="btn-red mt-6">Request a Quote on WhatsApp</a>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-7">
              <h3 className="text-xl font-bold !text-white">Leasing enquiry</h3>
              <p className="mt-2 text-white/70">Ask for leasing terms and a quotation for the {product.name}.</p>
              <a href={leasingUrl(product.name)} target="_blank" rel="noopener noreferrer" className="btn mt-6 bg-white text-brand-black hover:bg-brand-red hover:text-white">Enquire About Leasing</a>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x py-16" aria-labelledby="related-title">
          <h2 id="related-title" className="text-2xl font-extrabold sm:text-3xl">More from the {product.series} series</h2>
          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}
    </>
  )
}
