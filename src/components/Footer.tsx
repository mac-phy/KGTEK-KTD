import { Link } from 'react-router-dom'
import { Logo } from './Logo'
import { company } from '../lib/company'

export function Footer() {
  const year = new Date().getFullYear()
  const colTitle = 'mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/50'
  const link = 'text-sm text-white/75 transition-colors hover:text-white'

  return (
    <footer className="bg-brand-black text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 font-display text-base font-semibold text-white">{company.tagline}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">{company.description}</p>
        </div>

        <div>
          <h2 className={colTitle}>Quick links</h2>
          <ul className="space-y-3">
            <li><Link className={link} to="/products">Products</Link></li>
            <li><Link className={link} to="/about">About Us</Link></li>
            <li><Link className={link} to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h2 className={colTitle}>Product series</h2>
          <ul className="space-y-3">
            <li><Link className={link} to="/products?series=ECOSYS#catalogue">ECOSYS Series</Link></li>
            <li><Link className={link} to="/products?series=TASKalfa#catalogue">TASKalfa Series</Link></li>
          </ul>
        </div>

        <div>
          <h2 className={colTitle}>Contact</h2>
          <ul className="space-y-3 text-sm">
            <li><a className={link} href={company.phone1.href}>{company.phone1.display}</a></li>
            <li><a className={link} href={company.phone2.href}>{company.phone2.display}</a></li>
            <li><a className={link} href={company.email.href}>{company.email.display}</a></li>
            <li>
              <a className={link} href={company.whatsappHref} target="_blank" rel="noopener noreferrer">
                WhatsApp: {company.whatsappDisplay}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs leading-relaxed text-white/50 md:flex-row md:items-start md:justify-between">
          <p>© {year} {company.name}. All rights reserved.</p>
        
        </div>
      </div>
    </footer>
  )
}
