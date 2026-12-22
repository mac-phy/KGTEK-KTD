import { Link } from 'react-router-dom'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/"
      className="inline-flex items-center"
      aria-label="KG TEK LTD – Home"
    >
      <img
        src="/logo.png"
        alt="KG TEK LTD – Innovative Printing Solutions"
        width={552}
        height={109}
        className={`h-10 w-auto object-contain transition-transform duration-200 hover:scale-105 ${light ? 'brightness-0 invert' : ''}`}
      />
    </Link>
  )
}