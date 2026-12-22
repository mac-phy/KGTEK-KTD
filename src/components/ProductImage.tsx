import { useEffect, useRef, useState } from 'react'
import type { Product } from '../data/types'
import { PrinterIcon } from './Icons'

interface Props {
  product: Pick<Product, 'image' | 'imageAlt' | 'model'>
  className?: string
  /** Load immediately (hero / above the fold) instead of lazily */
  eager?: boolean
  /** Fit mode – cards use contain so no part of a printer is cropped */
  padded?: boolean
}

/**
 * Shows the official Kyocera product image with a loading skeleton.
 * If the image is missing or fails to load, a neutral printer icon is shown
 * rather than a broken-image glyph – never a photo of a different model.
 */
export function ProductImage({ product, className = '', eager = false, padded = true }: Props) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(product.image ? 'loading' : 'error')
  const ref = useRef<HTMLImageElement>(null)

  useEffect(() => {
    setStatus(product.image ? 'loading' : 'error')
  }, [product.image])

  useEffect(() => {
    const img = ref.current
    if (img?.complete && img.naturalWidth > 0) setStatus('loaded')
  }, [product.image])

  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-white ${className}`}>
      {status === 'loading' && <div className="absolute inset-0 animate-pulse bg-brand-grey" aria-hidden="true" />}
      {status === 'error' ? (
        <div role="img" aria-label={`${product.model} – product photo not available`} className="flex flex-col items-center gap-3 text-brand-black/25">
          <PrinterIcon className="h-24 w-24" strokeWidth={1} />
          <span className="font-display text-sm font-semibold tracking-wide text-brand-black/40">{product.model}</span>
        </div>
      ) : (
        <img
          ref={ref}
          src={product.image!}
          alt={product.imageAlt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`relative h-full w-full object-contain transition-opacity duration-300 ${padded ? 'p-5' : ''} ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  )
}
