import { Link } from 'react-router-dom'

export default function NotFound({ what = 'page' }: { what?: string }) {
  return (
    <section className="container-x py-28 text-center">
      <p className="section-eyebrow">Error 404</p>
      <h1 className="mt-3 text-4xl font-extrabold">We couldn’t find that {what}</h1>
      <p className="mx-auto mt-4 max-w-md text-brand-charcoal">
        The link may be out of date. Browse our current Kyocera range or get in touch and we will help.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link to="/products#catalogue" className="btn-red">View all products</Link>
        <Link to="/contact" className="btn-outline">Contact Us</Link>
      </div>
    </section>
  )
}
