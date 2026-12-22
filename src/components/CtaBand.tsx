import { Link } from 'react-router-dom'
import { quoteUrl } from '../lib/whatsapp'

export function CtaBand({ title = 'Not sure which printer suits your office?', text = 'Tell us about your volumes and workflow and we will help you choose, whether you are buying or leasing.' }) {
  return (
    <section className="bg-brand-red text-white">
      <div className="container-x flex flex-col items-start gap-6 py-14 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold !text-white sm:text-3xl">{title}</h2>
          <p className="mt-2 text-white/90">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={quoteUrl()} target="_blank" rel="noopener noreferrer" className="btn bg-white text-brand-red hover:bg-brand-black hover:text-white">
            Request a Quote
          </a>
          <Link to="/contact" className="btn border border-white/60 text-white hover:bg-white hover:text-brand-red">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  )
}
