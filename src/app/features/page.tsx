import type { Metadata } from 'next'
import { CtaBand } from '@/components/cta-band'
import { Icon } from '@/components/icons'
import { Prose } from '@/components/prose'
import { PageHeader } from '@/components/section'
import { home } from '@/config/site'
import { getFeatures } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Features',
  description: `${home.features.title}. ${home.features.subtitle}`,
  path: '/features/',
})

export default function FeaturesPage() {
  const features = getFeatures()
  return (
    <>
      <PageHeader eyebrow="Features" title={home.features.title} subtitle={home.features.subtitle} />

      <nav aria-label="Features on this page" className="mx-auto max-w-4xl px-4 sm:px-6">
        <ul className="flex flex-wrap justify-center gap-2">
          {features.map((feature) => (
            <li key={feature.slug}>
              <a
                href={`#${feature.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated px-3.5 py-1.5 text-sm font-medium text-muted hover:text-fg"
              >
                <Icon name={feature.icon} className="size-4 text-brand" />
                {feature.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        {features.map((feature) => (
          <section
            key={feature.slug}
            id={feature.slug}
            aria-labelledby={`${feature.slug}-title`}
            className="grid gap-6 border-t border-border py-14 first:border-t-0 first:pt-0 md:grid-cols-[1fr_1.6fr] md:gap-12"
          >
            <div className="md:sticky md:top-24 md:self-start">
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                <Icon name={feature.icon} className="size-6" />
              </span>
              <h2 id={`${feature.slug}-title`} className="mt-5 text-2xl font-semibold tracking-tight">
                {feature.title}
              </h2>
              <p className="mt-3 text-lg leading-8 text-muted">{feature.description}</p>
            </div>
            <Prose markdown={feature.content} />
          </section>
        ))}
        {features.length === 0 ? (
          <p className="text-center text-muted">No features published yet. Add one in Outstatic.</p>
        ) : null}
      </div>

      <CtaBand />
    </>
  )
}
