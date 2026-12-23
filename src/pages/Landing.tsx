import { Link } from 'react-router-dom'
import { HeroCarousel } from '../components/HeroCarousel'
import { ProductCard } from '../components/ProductCard'
import { ProductImage } from '../components/ProductImage'
import { SectionHeading } from '../components/SectionHeading'
import { CartIcon, ChatIcon, ConsultIcon, DocumentIcon } from '../components/Icons'
import { products } from '../data/products'
import { company } from '../lib/company'

const quickLinks = [
  { title: 'Explore Products', detail: 'Browse our printer catalogue', to: '/products', icon: CartIcon },
  { title: 'About KG TEK LTD', detail: 'Get to know our company', to: '/about', icon: ConsultIcon },
  { title: 'Contact Us', detail: 'Speak with our team', to: '/contact', icon: ChatIcon },
  { title: 'Printer Solutions', detail: 'Explore business printing', to: '/#solutions', icon: DocumentIcon },
]

const series = [
  { name: 'KYOCERA ECOSYS Series', key: 'ECOSYS' as const, slug: 'ecosys-m3040idn' },
  { name: 'KYOCERA TASKalfa Series', key: 'TASKalfa' as const, slug: 'taskalfa-3554ci' },
]

export default function Landing() {
  const companyImage = products.find((product) => product.slug === 'ecosys-m3040idn') ?? products[0]
  const featuredProducts = ['ecosys-m2640idw', 'taskalfa-3554ci', 'taskalfa-mz4000i']
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product) => product !== undefined)

  return (
    <>
      <HeroCarousel />

      <section className="container-x py-16 sm:py-20" aria-labelledby="quick-access-title">
        <h2 id="quick-access-title" className="text-center text-3xl font-extrabold sm:text-4xl">
          What are you looking for?
        </h2>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map(({ title, detail, to, icon: Icon }) => (
            <Link
              key={title}
              to={to}
              className="group flex min-h-28 items-center gap-4 rounded-2xl border border-brand-black/10 bg-white p-5 shadow-card transition-all hover:-translate-y-1 hover:border-brand-red/40 hover:shadow-lift focus-visible:outline"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-grey text-brand-red transition-colors group-hover:bg-brand-red group-hover:text-white">
                <Icon className="h-7 w-7" />
              </span>
              <span>
                <span className="block font-display text-base font-bold text-brand-black">{title}</span>
                <span className="mt-1 block text-sm text-brand-charcoal/70">{detail}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-brand-grey py-16 sm:py-20" aria-labelledby="about-kgtek-title">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="section-eyebrow">About KG TEK LTD</p>
            <h2 id="about-kgtek-title" className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Printing solutions built around your business
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-brand-charcoal">{company.description}</p>
            <Link to="/about" className="btn-red mt-7">
              Learn More About Us
            </Link>
          </div>
          <div className="overflow-hidden rounded-3xl border border-brand-black/10 bg-white shadow-lift">
            <ProductImage product={companyImage} className="aspect-[4/3] w-full" />
          </div>
        </div>
      </section>

      <section id="solutions" className="container-x py-16 sm:py-20" aria-labelledby="series-title">
        <SectionHeading
          eyebrow="Kyocera printer series"
          title="Find the right printer series for your workflow"
          text="Explore the ECOSYS and TASKalfa ranges, then compare available models and specifications in the catalogue."
          center
        />
        <h2 id="series-title" className="sr-only">Printer series</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {series.map((item) => {
            const product = products.find((printer) => printer.slug === item.slug)
            if (!product) return null

            return (
              <article
                key={item.key}
                className="grid overflow-hidden rounded-2xl border border-brand-black/10 bg-white shadow-card sm:grid-cols-[0.9fr_1.1fr]"
              >
                <ProductImage product={product} className="aspect-[4/3] w-full sm:aspect-auto sm:min-h-64" />
                <div className="flex flex-col items-start p-6 sm:p-8">
                  <p className="section-eyebrow">KYOCERA {item.key}</p>
                  <h3 className="mt-2 text-2xl font-extrabold">{item.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-charcoal">
                    Browse {item.key} multifunction printers and compare available models and specifications.
                  </p>
                  <Link to={`/products?series=${item.key}#catalogue`} className="btn-outline mt-6">
                    Explore Series
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="bg-brand-grey py-16 sm:py-20" aria-labelledby="featured-products-title">
        <div className="container-x">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-eyebrow">Featured printers</p>
              <h2 id="featured-products-title" className="mt-2 text-3xl font-extrabold sm:text-4xl">
                Explore selected Kyocera printers
              </h2>
            </div>
            <Link to="/products" className="btn-outline self-start sm:self-auto">
              View All Products
            </Link>
          </div>
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-14 text-white sm:py-16" aria-labelledby="contact-cta-title">
        <div className="container-x flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">KG TEK LTD</p>
            <h2 id="contact-cta-title" className="mt-2 text-3xl font-extrabold !text-white">
              Let’s find the right printing solution for you
            </h2>
            <p className="mt-3 leading-relaxed text-white/75">
              Contact our team to discuss Kyocera printer sales, leasing and your organisation’s requirements.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn-red">Contact Us</Link>
            <a
              href={company.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border border-white/40 text-white hover:bg-white hover:text-brand-black"
            >
              WhatsApp KG TEK LTD
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
