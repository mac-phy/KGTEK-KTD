export type Series = 'ECOSYS' | 'TASKalfa'
export type Colour = 'Colour' | 'Monochrome'

export interface SpecRow {
  label: string
  value: string
}

export interface SpecGroup {
  title: string
  rows: SpecRow[]
}

export interface SourceLink {
  label: string
  url: string
}

export interface Product {
  /** URL slug – used for /products/:slug */
  slug: string
  /** Full commercial name, e.g. "KYOCERA ECOSYS M3040idn" */
  name: string
  /** Model only, e.g. "ECOSYS M3040idn" */
  model: string
  series: Series
  colour: Colour
  /** Short descriptor shown on cards, e.g. "A4 monochrome MFP" */
  category: string
  /** One or two sentences for the product card */
  shortDescription: string
  /** Longer overview for the details page */
  overview: string
  /** Exactly three verified key specifications for the product card */
  highlights: { label: string; value: string }[]
  keyFeatures: string[]
  standardFeatures: string[]
  optionalAccessories: string[]
  specGroups: SpecGroup[]
  /**
   * Official Kyocera product image. `null` means no verified official image URL
   * was available – the UI shows a neutral printer icon instead of a wrong photo.
   */
  image: string | null
  imageAlt: string
  /** Kyocera page the product image came from (for manual verification) */
  imageSourceUrl: string | null
  /** Primary official source for this product */
  sourceUrl: string
  /** All official sources used for the specifications */
  sources: SourceLink[]
  /** Information that could not be verified and was deliberately omitted */
  omitted: string[]
}
