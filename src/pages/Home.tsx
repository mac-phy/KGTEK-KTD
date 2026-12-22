import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { AudienceStrip } from '../components/AudienceStrip'
import { Services } from '../components/Services'
import { Catalogue, filters, type FilterKey } from '../components/Catalogue'
import { CtaBand } from '../components/CtaBand'

const parseFilter = (search: string): FilterKey => {
  const v = new URLSearchParams(search).get('series')
  return filters.find((f) => f.key.toLowerCase() === v?.toLowerCase())?.key ?? 'all'
}

export default function Home() {
  const { search, hash, key } = useLocation()
  const [filter, setFilter] = useState<FilterKey>('all')

  // Every navigation (even to the same URL) gets a new `key`, so footer/breadcrumb
  // links like /?series=ECOSYS#catalogue always apply their filter and scroll.
  useEffect(() => {
    setFilter(parseFilter(search))
    if (hash) requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const changeFilter = (f: FilterKey) => setFilter(f)

  return (
    <>
      <Hero />
      <AudienceStrip />
      <Services />
      <Catalogue filter={filter} onFilterChange={changeFilter} />
      <CtaBand />
    </>
  )
}
