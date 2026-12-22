interface Props { eyebrow?: string; title: string; text?: string; center?: boolean }

export function SectionHeading({ eyebrow, title, text, center }: Props) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-relaxed text-brand-charcoal sm:text-lg">{text}</p>}
    </div>
  )
}
