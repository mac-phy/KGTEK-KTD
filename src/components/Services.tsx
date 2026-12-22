import { CartIcon, DocumentIcon, LeaseIcon } from './Icons'
import { SectionHeading } from './SectionHeading'

const services = [
  { icon: CartIcon, title: 'Printer Sales', text: 'Explore reliable Kyocera printing equipment for businesses of different sizes.' },
  { icon: LeaseIcon, title: 'Printer Leasing', text: 'Flexible printer leasing solutions tailored to organizational needs.' },
  { icon: DocumentIcon, title: 'Document Solutions', text: 'Efficient printing, scanning and document management solutions.' },
]

export function Services() {
  return (
    <section className="bg-white py-20 lg:py-24" aria-labelledby="services-title">
      <div className="container-x">
        <SectionHeading eyebrow="What we do" title="Printing solutions built around your office" center />
        <h2 id="services-title" className="sr-only">Our services</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map(({ icon: Icon, title, text }) => (
            <div key={title} className="group rounded-2xl border border-brand-black/10 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/40 hover:shadow-lift">
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red transition-colors group-hover:bg-brand-red group-hover:text-white">
                <Icon className="h-7 w-7" />
              </span>
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-relaxed text-brand-charcoal">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
