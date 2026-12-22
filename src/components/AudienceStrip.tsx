const audiences = [
  'Corporate organisations',
  'Government institutions',
  'Hospitals',
  'Universities & schools',
  'Small & medium businesses',
  'NGOs',
]

export function AudienceStrip() {
  return (
    <section aria-label="Who our printing solutions are designed for" className="bg-brand-black text-white">
      <div className="container-x flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:gap-10">
        <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">Solutions for</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm font-medium text-white/85">
          {audiences.map((a) => (
            <li key={a} className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-red" />
              {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
