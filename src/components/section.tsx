import type { ReactNode } from 'react'

/** Centered eyebrow + heading + intro used at the top of home page sections. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  id: string
  eyebrow?: string
  title: string
  subtitle?: ReactNode
  align?: 'center' | 'left'
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={id} className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-4 text-lg leading-8 text-pretty text-muted">{subtitle}</p> : null}
    </div>
  )
}

/** Heading block at the top of inner pages (features, pricing, changelog, blog). */
export function PageHeader({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: ReactNode }) {
  return (
    <header className="mx-auto max-w-3xl px-4 pt-16 pb-10 text-center sm:px-6 sm:pt-24">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
      {subtitle ? <p className="mt-5 text-lg leading-8 text-pretty text-muted">{subtitle}</p> : null}
    </header>
  )
}
