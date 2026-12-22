import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  getCanonicalUrl,
  getPageSeo,
  getSocialImage,
  getStructuredData,
  normalizeSiteUrl,
} from './seo'

function setMeta(attribute: 'name' | 'property', key: string, content: string | undefined) {
  const selector = `meta[${attribute}="${key}"]`
  const existing = document.querySelector<HTMLMetaElement>(selector)

  if (!content) {
    existing?.remove()
    return
  }

  const tag = existing ?? document.createElement('meta')
  tag.setAttribute(attribute, key)
  tag.content = content
  if (!existing) document.head.appendChild(tag)
}

function setCanonical(href: string | undefined) {
  const existing = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!href) {
    existing?.remove()
    return
  }

  const tag = existing ?? document.createElement('link')
  tag.rel = 'canonical'
  tag.href = href
  if (!existing) document.head.appendChild(tag)
}

export function usePageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = getPageSeo(pathname)
    const siteUrl = normalizeSiteUrl(import.meta.env.VITE_SITE_URL)
    const canonical = getCanonicalUrl(pathname, siteUrl)
    const image = getSocialImage(pathname, siteUrl)
    const schema = document.querySelector<HTMLScriptElement>('script[data-seo-schema]')

    document.title = page.title
    setMeta('name', 'description', page.description)
    setMeta('name', 'robots', page.noIndex ? 'noindex, nofollow' : undefined)
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:description', page.description)
    setMeta('property', 'og:type', pathname.startsWith('/products/') ? 'product' : 'website')
    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:image', image)
    setMeta('name', 'twitter:card', image ? 'summary_large_image' : 'summary')
    setMeta('name', 'twitter:title', page.title)
    setMeta('name', 'twitter:description', page.description)
    setMeta('name', 'twitter:image', image)
    setCanonical(canonical)

    const script = schema ?? document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.seoSchema = ''
    script.textContent = JSON.stringify(getStructuredData(pathname, siteUrl)).replace(/</g, '\\u003c')
    if (!schema) document.head.appendChild(script)
  }, [pathname])
}
