import { useEffect, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRightIcon } from './Icons'

const slides = [
  {
    image: '/hero-ecosys-m2640idw-crop.png',
    background: '/hero-office-background.jpg',
    alt: 'KYOCERA ECOSYS M2640idw multifunction printer',
    eyebrow: 'KG TEK LTD · INNOVATIVE PRINTING SOLUTIONS',
    title: 'Smarter printing for the way you work',
    description: 'Explore dependable Kyocera printers and solutions designed for your organisation.',
    action: 'Explore Products',
    to: '/products',
  },
  {
    image: '/hero-taskalfa-4012i-crop.png',
    background: '/hero-bg-business.jpg',
    alt: 'KYOCERA TASKalfa 4012i multifunction printer',
    eyebrow: 'KYOCERA TASKalfa',
    title: 'Discover the TASKalfa 4012i',
    description: 'Explore dependable A3 multifunction performance for demanding office workflows.',
    action: 'View TASKalfa Series',
    to: '/products?series=TASKalfa#catalogue',
  },
  {
    image: '/hero-taskalfa-mz4000i-crop.png',
    background: '/hero-bg-commercial.jpg',
    alt: 'KYOCERA TASKalfa MZ4000i multifunction printer',
    eyebrow: 'KYOCERA TASKalfa',
    title: 'Reliable printing for busy teams',
    description: 'Explore TASKalfa models and their specifications in our printer catalogue.',
    action: 'View TASKalfa Series',
    to: '/products?series=TASKalfa#catalogue',
  },
  {
    image: '/hero-taskalfa-3554ci-crop.png',
    background: '/hero-bg-sustainability.jpg',
    alt: 'KYOCERA TASKalfa 3554ci colour multifunction printer',
    eyebrow: 'HERE TO HELP',
    title: 'Let’s find the right solution',
    description: 'Talk to KG TEK LTD about printer sales, leasing and your organisation’s needs.',
    action: 'Contact Us',
    to: '/contact',
  },
]

export function HeroCarousel() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const respectPreference = () => {
      if (preference.matches) setPlaying(false)
    }

    respectPreference()
    preference.addEventListener('change', respectPreference)
    return () => preference.removeEventListener('change', respectPreference)
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % slides.length)
    }, 6000)
    return () => window.clearInterval(timer)
  }, [playing])

  const move = (offset: number) => {
    setActive((index) => (index + offset + slides.length) % slides.length)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      move(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      move(1)
    }
  }

  return (
    <section
      aria-label="Featured printing solutions"
      aria-roledescription="carousel"
      className="relative isolate overflow-hidden bg-brand-black text-white"
      onKeyDown={onKeyDown}
      tabIndex={0}
    >
      <div className="relative min-h-[440px] sm:min-h-[500px] lg:min-h-[570px]">
        {slides.map((slide, index) => (
          <div
            key={slide.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}`}
            aria-hidden={active !== index}
            className={`absolute inset-0 transition-opacity duration-700 ${
              active === index ? 'z-10 opacity-100' : 'z-0 opacity-0'
            }`}
          >
            <img
              src={slide.background}
              alt=""
              aria-hidden="true"
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-brand-black/55" />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-black/95 via-brand-black/55 to-brand-black/10" />

            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-black/30 to-transparent" />
          </div>
        ))}
        <div className="container-x relative z-20 flex min-h-[440px] items-start pt-8 sm:min-h-[500px] sm:items-center sm:pt-0 lg:min-h-[570px]">
          <div className="max-w-[62%] sm:max-w-[52%] lg:max-w-[48%]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75 sm:text-xs sm:tracking-[0.2em]">{slides[active].eyebrow}</p>
            <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-[1.06] !text-white sm:mt-5 sm:text-5xl lg:text-6xl">
              {slides[active].title}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-snug text-white/85 sm:mt-6 sm:text-lg sm:leading-relaxed">
              {slides[active].description}
            </p>
            <Link to={slides[active].to} className="btn-red mt-5 min-h-12 px-5 text-sm sm:mt-8 sm:px-6 sm:text-base">
              {slides[active].action} <ArrowRightIcon className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 bg-brand-black/75">
        <div className="container-x flex min-h-[68px] items-center justify-between gap-5">
          <p className="text-sm font-medium text-white/75">
            <span className="text-white">{String(active + 1).padStart(2, '0')}</span>
            <span aria-hidden="true"> / {String(slides.length).padStart(2, '0')}</span>
            <span className="sr-only"> of {slides.length} slides</span>
          </p>

          <div className="flex items-center gap-2" role="group" aria-label="Choose slide">
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                aria-label={`Show slide ${index + 1}: ${slide.title}`}
                aria-current={active === index ? 'true' : undefined}
                onClick={() => setActive(index)}
                className={`h-2.5 rounded-full transition-all ${
                  active === index ? 'w-8 bg-brand-red' : 'w-2.5 bg-white/50 hover:bg-white'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 text-xl leading-none transition-colors hover:bg-white/15 focus-visible:outline"
            >
              <span aria-hidden="true">‹</span>
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 text-xl leading-none transition-colors hover:bg-white/15 focus-visible:outline"
            >
              <span aria-hidden="true">›</span>
            </button>
            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              aria-label={playing ? 'Pause slide rotation' : 'Play slide rotation'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 text-sm font-bold transition-colors hover:bg-white/15 focus-visible:outline"
            >
              <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
