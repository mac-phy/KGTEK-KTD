import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/SectionHeading'
import { CtaBand } from '../components/CtaBand'
import { ProductImage } from '../components/ProductImage'
import { CartIcon, ConsultIcon, DocumentIcon, EyeIcon, LeaseIcon, TargetIcon } from '../components/Icons'
import { products } from '../data/products'
import { company } from '../lib/company'

const services = [
  { icon: CartIcon, title: 'Kyocera Printer Sales', text: 'Kyocera ECOSYS and TASKalfa multifunction printers matched to the size and needs of your organisation.' },
  { icon: LeaseIcon, title: 'Printer Leasing', text: 'Flexible leasing options for organisations that prefer to lease their printing equipment.' },
  { icon: DocumentIcon, title: 'Document Printing Solutions', text: 'Printing, scanning and document management solutions that keep paperwork moving efficiently.' },
  { icon: ConsultIcon, title: 'Product Consultation', text: 'Talk to us about your printing requirements and we will help you compare models and specifications.' },
]

export default function About() {
  const showcase = ['taskalfa-3554ci', 'ecosys-m2640idw', 'taskalfa-5002i'].map((s) => products.find((p) => p.slug === s)!).filter(Boolean)

  return (
    <>
      <section className="relative overflow-hidden bg-brand-black text-white">
        <div aria-hidden="true" className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-red/25" />
        <div className="container-x relative py-20 lg:py-28">
          <p className="section-eyebrow">About us</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight !text-white sm:text-5xl">
            About {company.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/75">{company.tagline}</p>
        </div>
      </section>

      <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading eyebrow="Who we are" title="Printing solutions that support your business" />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-brand-charcoal">
            <p>KG TEK LTD provides innovative printing solutions designed to help businesses improve productivity and streamline document management.</p>
            <p>We offer Kyocera printer sales and leasing services, delivering reliable printing solutions tailored to the operational needs of businesses.</p>
            <p>Our goal is to help organizations access efficient, dependable and cost-effective document printing technology.</p>
          </div>
          <Link to="/products#catalogue" className="btn-red mt-8">Browse our printers</Link>
        </div>

        <div aria-hidden="false" className="grid grid-cols-2 gap-4">
          {showcase.map((p, i) => (
            <Link
              key={p.slug}
              to={`/products/${p.slug}`}
              className={`overflow-hidden rounded-2xl border border-brand-black/10 bg-white shadow-card transition-shadow hover:shadow-lift ${i === 0 ? 'col-span-2' : ''}`}
            >
              <ProductImage product={p} className={i === 0 ? 'aspect-[16/9] w-full' : 'aspect-square w-full'} />
              <p className="border-t border-brand-black/5 px-4 py-3 font-display text-sm font-bold text-brand-black">{p.name}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-brand-grey py-20" aria-labelledby="about-services">
        <div className="container-x">
          <SectionHeading eyebrow="Our services" title="How we can help" center />
          <h2 id="about-services" className="sr-only">Our services</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-brand-black/10 bg-white p-7 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-charcoal">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x grid gap-6 py-20 md:grid-cols-2">
        <div className="rounded-2xl border border-brand-black/10 p-9 shadow-card">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red text-white"><TargetIcon className="h-6 w-6" /></span>
          <h2 className="mt-6 text-2xl font-extrabold">Our Mission</h2>
          <p className="mt-3 text-lg leading-relaxed text-brand-charcoal">To provide reliable and efficient printing solutions that support business productivity and operational efficiency.</p>
        </div>
        <div className="rounded-2xl bg-brand-black p-9 text-white shadow-card">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red text-white"><EyeIcon className="h-6 w-6" /></span>
          <h2 className="mt-6 text-2xl font-extrabold !text-white">Our Vision</h2>
          <p className="mt-3 text-lg leading-relaxed text-white/75">To become a trusted provider of innovative printing and document management solutions.</p>
        </div>
      </section>

      <CtaBand title="Let’s talk about your printing needs" text="Get in touch for a quotation on Kyocera printer sales or leasing." />
    </>
  )
}
