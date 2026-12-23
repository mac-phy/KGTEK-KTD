import { products, getProduct } from '../data/products'
import type { Product } from '../data/types'
import { company } from './company'

export interface PageSeo {
  title: string
  description: string
  noIndex?: boolean
}

const homeSeo: PageSeo = {
  title: 'KG TEK LTD | Innovative Printing Solutions & Kyocera Printers',
  description:
    "Explore KG TEK LTD's range of Kyocera ECOSYS and TASKalfa printers, discover business printing solutions, and contact our team for product enquiries.",
}

const catalogueSeo: PageSeo = {
  title: 'Kyocera Printer Catalogue | KG TEK LTD',
  description:
    'Browse Kyocera ECOSYS and TASKalfa multifunction printers from KG TEK LTD. Compare product specifications and enquire about sales or leasing.',
}

const aboutSeo: PageSeo = {
  title: 'About Us | KG TEK LTD',
  description:
    'KG TEK LTD provides innovative printing solutions, including Kyocera printer sales and leasing, to help businesses improve productivity and streamline document management.',
}

const contactSeo: PageSeo = {
  title: 'Contact Us | KG TEK LTD',
  description:
    'Contact KG TEK LTD for Kyocera printer sales and leasing. Call 0710202563 or 0759172191, email kgtek@gmail.com or message us on WhatsApp.',
}

const pageNotFoundSeo: PageSeo = {
  title: 'Page not found | KG TEK LTD',
  description: 'The page you are looking for could not be found.',
  noIndex: true,
}

const productNotFoundSeo: PageSeo = {
  title: 'Product not found | KG TEK LTD',
  description: 'This product could not be found.',
  noIndex: true,
}

const normalizePath = (pathname: string) => {
  const path = pathname.replace(/\/+$/, '')
  return path || '/'
}

export function getPageSeo(pathname: string): PageSeo {
  const path = normalizePath(pathname)
  if (path === '/') return homeSeo
  if (path === '/products') return catalogueSeo
  if (path === '/about') return aboutSeo
  if (path === '/contact') return contactSeo

  const productMatch = path.match(/^\/products\/([^/]+)$/)
  if (productMatch) {
    const product = getProduct(productMatch[1])
    if (!product) return productNotFoundSeo
    return {
      title: `${product.name} – Specifications & Quote | KG TEK LTD`,
      description: `${product.name}: ${product.shortDescription} View specifications and request a quotation or leasing terms from KG TEK LTD.`,
    }
  }

  return pageNotFoundSeo
}

export function normalizeSiteUrl(value: string | undefined): string | undefined {
  if (!value?.trim()) return undefined

  let url: URL
  try {
    url = new URL(value.trim())
  } catch {
    throw new Error('VITE_SITE_URL must be an absolute production http(s) URL.')
  }

  const hostname = url.hostname.toLowerCase()
  const isLoopback =
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname === '::1' ||
    hostname === '[::1]' ||
    /^127(?:\.\d{1,3}){3}$/.test(hostname)

  if (
    !['http:', 'https:'].includes(url.protocol) ||
    isLoopback ||
    hostname.endsWith('.local') ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      'VITE_SITE_URL must be a production http(s) origin without a path, query, credentials, or localhost hostname.',
    )
  }

  return url.origin
}

export function getCanonicalUrl(pathname: string, siteUrl?: string): string | undefined {
  if (!siteUrl) return undefined
  const path = normalizePath(pathname)
  return `${siteUrl}${path === '/' ? '/' : path}`
}

function absoluteImageUrl(image: string, siteUrl?: string): string | undefined {
  if (/^https:\/\//i.test(image)) return image
  return siteUrl ? `${siteUrl}${image.startsWith('/') ? image : `/${image}`}` : undefined
}

export function getSocialImage(pathname: string, siteUrl?: string): string | undefined {
  const path = normalizePath(pathname)
  const productSlug = path.match(/^\/products\/([^/]+)$/)?.[1]
  const product = productSlug ? getProduct(productSlug) : undefined
  const featured = path === '/' ? products.find((item) => item.slug === 'taskalfa-3554ci') : product

  if (!featured?.image || !featured.imageSourceUrl) return undefined
  return absoluteImageUrl(featured.image, siteUrl)
}

export function getStructuredData(pathname: string, siteUrl?: string) {
  const path = normalizePath(pathname)
  const canonical = getCanonicalUrl(path, siteUrl)
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      name: company.name,
      description: company.description,
      ...(siteUrl ? { url: siteUrl, logo: `${siteUrl}/logo.png` } : {}),
      contactPoint: [
        { '@type': 'ContactPoint', telephone: company.phone1.href.replace('tel:', ''), contactType: 'sales' },
        { '@type': 'ContactPoint', telephone: company.phone2.href.replace('tel:', ''), contactType: 'sales' },
        { '@type': 'ContactPoint', email: company.email.display, contactType: 'sales' },
      ],
    },
    {
      '@type': 'WebSite',
      name: company.name,
      description: company.description,
      ...(siteUrl ? { url: siteUrl } : {}),
    },
  ]

  if (path === '/' || path === '/products') {
    const page = getPageSeo(path)
    graph.push({
      '@type': 'WebPage',
      name: page.title,
      description: page.description,
      ...(canonical ? { url: canonical } : {}),
    })
  }

  const productSlug = path.match(/^\/products\/([^/]+)$/)?.[1]
  const product: Product | undefined = productSlug ? getProduct(productSlug) : undefined

  if (product) {
    const image = product.image && product.imageSourceUrl
      ? absoluteImageUrl(product.image, siteUrl)
      : undefined

    graph.push({
      '@type': 'Product',
      name: product.name,
      model: product.model,
      description: product.shortDescription,
      category: product.category,
      brand: { '@type': 'Brand', name: 'KYOCERA' },
      ...(canonical ? { url: canonical } : {}),
      ...(image ? { image } : {}),
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}

export function getPrerenderPaths(): string[] {
  return [
    '/',
    '/products',
    '/about',
    '/contact',
    ...products.map((product) => `/products/${product.slug}`),
  ]
}
