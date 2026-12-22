import { useEffect, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products } from '../data/products'
import { company } from '../lib/company'
import { whatsappUrl } from '../lib/whatsapp'
import { MailIcon, PhoneIcon, WhatsAppIcon } from '../components/Icons'

type Service = 'Purchase' | 'Leasing'
interface Values { fullName: string; companyName: string; phone: string; email: string; product: string; service: Service | ''; message: string }
type Errors = Partial<Record<keyof Values, string>>

const NOT_SURE = 'Not sure yet – please advise'

const validate = (v: Values): Errors => {
  const e: Errors = {}
  if (v.fullName.trim().length < 2) e.fullName = 'Please enter your full name.'
  const digits = v.phone.replace(/\D/g, '')
  if (!/^[+\d][\d\s()-]*$/.test(v.phone.trim()) || digits.length < 9 || digits.length > 15) e.phone = 'Enter a valid phone number, e.g. 0712 345 678.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (!v.product) e.product = 'Please choose a product.'
  if (!v.service) e.service = 'Please choose Purchase or Leasing.'
  if (v.message.trim().length < 10) e.message = 'Please add a short message (at least 10 characters).'
  return e
}

const buildMessage = (v: Values) => {
  const interest = v.product === NOT_SURE ? 'a Kyocera printer (I would like advice on the right model)' : v.product
  const intent = v.service === 'Leasing' ? `leasing ${interest}` : `purchasing ${interest}`
  return [
    `Hello KG TEK LTD, I am interested in ${intent}.`,
    '',
    `Name: ${v.fullName.trim()}`,
    v.companyName.trim() ? `Company: ${v.companyName.trim()}` : null,
    `Phone: ${v.phone.trim()}`,
    `Email: ${v.email.trim()}`,
    `Service required: ${v.service}`,
    '',
    `Message: ${v.message.trim()}`,
  ].filter((l): l is string => l !== null).join('\n')
}

const field = 'w-full rounded-lg border bg-white px-4 py-3 text-sm text-brand-black placeholder:text-brand-charcoal/45 focus:outline-none focus:ring-2'
const fieldOk = 'border-brand-black/15 focus:border-brand-red focus:ring-brand-red/20'
const fieldBad = 'border-brand-red focus:border-brand-red focus:ring-brand-red/30'

export default function Contact() {
  const [params] = useSearchParams()
  const preProduct = products.find((p) => p.slug === params.get('product'))
  const preService = params.get('service')?.toLowerCase() === 'leasing' ? 'Leasing' : params.get('service')?.toLowerCase() === 'purchase' ? 'Purchase' : ''

  const [values, setValues] = useState<Values>({
    fullName: '', companyName: '', phone: '', email: '',
    product: '', service: '', message: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState<null | { channel: 'whatsapp' | 'email'; link: string }>(null)

  useEffect(() => {
    if (!preProduct && !preService) return
    setValues((current) => ({
      ...current,
      product: current.product || preProduct?.name || '',
      service: current.service || preService,
    }))
  }, [preProduct, preService])

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setValues((s) => ({ ...s, [k]: val }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const submit = (channel: 'whatsapp' | 'email') => {
    const errs = validate(values)
    setErrors(errs)
    setSent(null)
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      requestAnimationFrame(() => document.getElementById(`f-${first}`)?.focus())
      return
    }
    const message = buildMessage(values)
    const link =
      channel === 'whatsapp'
        ? whatsappUrl(message)
        : `mailto:kgtek@gmail.com?subject=${encodeURIComponent(`Enquiry: ${values.product === NOT_SURE ? 'Kyocera printer' : values.product} (${values.service})`)}&body=${encodeURIComponent(message)}`
    if (channel === 'whatsapp') window.open(link, '_blank', 'noopener,noreferrer')
    else window.location.href = link
    setSent({ channel, link })
  }

  const onSubmit = (e: FormEvent) => { e.preventDefault(); submit('whatsapp') }

  const Err = ({ id }: { id: keyof Values }) =>
    errors[id] ? <p id={`e-${id}`} className="mt-1.5 text-sm font-medium text-brand-red">{errors[id]}</p> : null
  const aria = (id: keyof Values) => ({ 'aria-invalid': !!errors[id], 'aria-describedby': errors[id] ? `e-${id}` : undefined })
  const label = 'mb-1.5 block text-sm font-semibold text-brand-black'

  const infoCard = 'flex items-start gap-4 rounded-2xl border border-brand-black/10 bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-red/40 hover:shadow-lift'
  const iconBox = 'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red'

  return (
    <>
      <section className="relative overflow-hidden bg-brand-black text-white">
        <div aria-hidden="true" className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-red/25" />
        <div className="container-x relative py-16 lg:py-24">
          <p className="section-eyebrow">Contact us</p>
          <h1 className="mt-4 text-4xl font-extrabold !text-white sm:text-5xl">Let’s talk printing</h1>
          <p className="mt-4 max-w-xl text-lg text-white/75">Request a quotation, ask about leasing or get advice on the right Kyocera printer for your office.</p>
        </div>
      </section>

      <section className="container-x grid gap-12 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
        <div>
          <h2 className="text-2xl font-extrabold">{company.name}</h2>
          <p className="mt-2 text-brand-charcoal">{company.tagline}</p>
          <ul className="mt-8 space-y-4">
            <li>
              <a href={company.phone1.href} className={infoCard}>
                <span className={iconBox}><PhoneIcon className="h-5 w-5" /></span>
                <span><span className="block text-xs font-semibold uppercase tracking-wider text-brand-charcoal/60">Phone 1</span><span className="font-display text-lg font-bold text-brand-black">{company.phone1.raw}</span></span>
              </a>
            </li>
            <li>
              <a href={company.phone2.href} className={infoCard}>
                <span className={iconBox}><PhoneIcon className="h-5 w-5" /></span>
                <span><span className="block text-xs font-semibold uppercase tracking-wider text-brand-charcoal/60">Phone 2</span><span className="font-display text-lg font-bold text-brand-black">{company.phone2.raw}</span></span>
              </a>
            </li>
            <li>
              <a href={company.email.href} className={infoCard}>
                <span className={iconBox}><MailIcon className="h-5 w-5" /></span>
                <span><span className="block text-xs font-semibold uppercase tracking-wider text-brand-charcoal/60">Email</span><span className="font-display text-lg font-bold text-brand-black">{company.email.display}</span></span>
              </a>
            </li>
            <li>
              <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className={infoCard}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#128C4A]"><WhatsAppIcon className="h-5 w-5" /></span>
                <span><span className="block text-xs font-semibold uppercase tracking-wider text-brand-charcoal/60">WhatsApp</span><span className="font-display text-lg font-bold text-brand-black">{company.whatsappDisplay}</span></span>
              </a>
            </li>
          </ul>
        </div>

        <div className="rounded-3xl border border-brand-black/10 bg-white p-6 shadow-card sm:p-9">
          <h2 className="text-2xl font-extrabold">Send us an enquiry</h2>
          <p className="mt-2 text-sm text-brand-charcoal">
            Your enquiry is sent through WhatsApp or your email app – nothing is stored on this website. Fields marked * are required.
          </p>

          <form onSubmit={onSubmit} noValidate className="mt-7 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="f-fullName" className={label}>Full name *</label>
              <input id="f-fullName" autoComplete="name" value={values.fullName} onChange={(e) => set('fullName', e.target.value)} className={`${field} ${errors.fullName ? fieldBad : fieldOk}`} {...aria('fullName')} />
              <Err id="fullName" />
            </div>
            <div>
              <label htmlFor="f-companyName" className={label}>Company name <span className="font-normal text-brand-charcoal/60">(optional)</span></label>
              <input id="f-companyName" autoComplete="organization" value={values.companyName} onChange={(e) => set('companyName', e.target.value)} className={`${field} ${fieldOk}`} />
            </div>
            <div>
              <label htmlFor="f-phone" className={label}>Phone number *</label>
              <input id="f-phone" type="tel" autoComplete="tel" placeholder="0712 345 678" value={values.phone} onChange={(e) => set('phone', e.target.value)} className={`${field} ${errors.phone ? fieldBad : fieldOk}`} {...aria('phone')} />
              <Err id="phone" />
            </div>
            <div>
              <label htmlFor="f-email" className={label}>Email address *</label>
              <input id="f-email" type="email" autoComplete="email" value={values.email} onChange={(e) => set('email', e.target.value)} className={`${field} ${errors.email ? fieldBad : fieldOk}`} {...aria('email')} />
              <Err id="email" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="f-product" className={label}>Product of interest *</label>
              <select id="f-product" value={values.product} onChange={(e) => set('product', e.target.value)} className={`${field} ${errors.product ? fieldBad : fieldOk}`} {...aria('product')}>
                <option value="">Select a printer…</option>
                {products.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
                <option value={NOT_SURE}>{NOT_SURE}</option>
              </select>
              <Err id="product" />
            </div>
            <fieldset className="sm:col-span-2">
              <legend className={label}>Service required *</legend>
              <div className="flex gap-3">
                {(['Purchase', 'Leasing'] as Service[]).map((s, i) => (
                  <label key={s} className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-semibold transition-colors has-[:checked]:border-brand-red has-[:checked]:bg-brand-red/5 has-[:checked]:text-brand-red has-[:focus-visible]:outline ${errors.service ? 'border-brand-red' : 'border-brand-black/15'}`}>
                    <input id={i === 0 ? 'f-service' : undefined} type="radio" name="service" value={s} checked={values.service === s} onChange={() => set('service', s)} className="h-4 w-4 accent-[#E60012]" />
                    {s}
                  </label>
                ))}
              </div>
              <Err id="service" />
            </fieldset>
            <div className="sm:col-span-2">
              <label htmlFor="f-message" className={label}>Message *</label>
              <textarea id="f-message" rows={5} value={values.message} onChange={(e) => set('message', e.target.value)} className={`${field} resize-y ${errors.message ? fieldBad : fieldOk}`} {...aria('message')} />
              <Err id="message" />
            </div>

            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
              <button type="submit" className="btn bg-[#128C4A] px-6 text-white hover:bg-[#0E7A3F] sm:flex-1">
                <WhatsAppIcon className="h-5 w-5" /> Send on WhatsApp
              </button>
              <button type="button" onClick={() => submit('email')} className="btn-outline px-6 sm:flex-1">
                <MailIcon className="h-5 w-5" /> Send by Email
              </button>
            </div>
          </form>

          {sent && (
            <div role="status" className="mt-6 rounded-xl border border-brand-black/10 bg-brand-grey p-4 text-sm text-brand-charcoal">
              {sent.channel === 'whatsapp'
                ? 'WhatsApp should now be open with your enquiry written out. Your enquiry has not been delivered yet — press Send in WhatsApp to deliver it to KG TEK LTD.'
                : 'Your email app should now be open with your enquiry written out. Your enquiry has not been delivered yet — press Send in your email app to deliver it to KG TEK LTD.'}{' '}
              Nothing opened?{' '}
              <a href={sent.link} target={sent.channel === 'whatsapp' ? '_blank' : undefined} rel="noopener noreferrer" className="font-semibold text-brand-red underline">
                Open {sent.channel === 'whatsapp' ? 'WhatsApp' : 'your email app'}
              </a>.
            </div>
          )}
        </div>
      </section>
    </>
  )
}
