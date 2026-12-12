import Link from 'next/link'
import { Icon } from '@/components/icons'
import type { Feature } from '@/lib/content'

/** Grid of feature cards. Each card links to its section on /features/. */
export function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {features.map((feature) => (
        <li
          key={feature.slug}
          className="group relative rounded-2xl border border-border bg-elevated p-6 transition-colors hover:border-brand/40"
        >
          <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <Icon name={feature.icon} className="size-5" />
          </span>
          <h3 className="mt-5 text-lg font-semibold">
            <Link href={`/features/#${feature.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
              {feature.title}
            </Link>
          </h3>
          <p className="mt-2 leading-7 text-muted">{feature.description}</p>
          <Icon
            name="arrowRight"
            className="absolute top-6 right-6 size-4 text-muted opacity-0 transition-opacity group-hover:opacity-100"
          />
        </li>
      ))}
    </ul>
  )
}
