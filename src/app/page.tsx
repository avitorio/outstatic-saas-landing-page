import type { Metadata } from 'next'
import Link from 'next/link'
import { ChangelogCard } from '@/components/changelog'
import { CtaBand } from '@/components/cta-band'
import { FaqList } from '@/components/faq-list'
import { FeatureGrid } from '@/components/feature-grid'
import { HeroMockup } from '@/components/hero-mockup'
import { Icon } from '@/components/icons'
import { JsonLd } from '@/components/json-ld'
import { PricingTable } from '@/components/pricing-table'
import { SectionHeading } from '@/components/section'
import { SmartLink } from '@/components/smart-link'
import { home, pricing, site } from '@/config/site'
import { getChangelog, getFaqs, getFeatures } from '@/lib/content'
import { organizationJsonLd, pageMetadata, RSS_PATH } from '@/lib/seo'
import { absoluteUrl } from '@/lib/site-url'

export const metadata: Metadata = pageMetadata({ path: '/' })

export default function HomePage() {
  const features = getFeatures()
  const changelog = getChangelog()
  const latest = changelog[0]
  const faqs = getFaqs()

  return (
    <>
      <JsonLd
        data={{
          '@graph': [
            organizationJsonLd(),
            {
              '@type': 'WebSite',
              '@id': absoluteUrl('/#website'),
              name: site.name,
              url: absoluteUrl('/'),
              description: site.description,
              inLanguage: site.locale,
              publisher: { '@id': absoluteUrl('/#organization') },
            },
            {
              '@type': 'SoftwareApplication',
              name: site.name,
              description: site.description,
              url: absoluteUrl('/'),
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              publisher: { '@id': absoluteUrl('/#organization') },
              offers: pricing.tiers.flatMap((tier) =>
                tier.price
                  ? [{ '@type': 'Offer', name: tier.name, price: tier.price.monthly, priceCurrency: pricing.currency }]
                  : [],
              ),
            },
          ],
        }}
      />

      {/* Hero */}
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,var(--color-surface),var(--color-bg)_70%)]"
        />
        <div className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            {latest ? (
              <Link
                href={`/changelog/${latest.slug}/`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated py-1 pr-3 pl-1 text-sm shadow-sm hover:border-brand/40"
              >
                <span className="rounded-full bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand">
                  {latest.version ? `New in ${latest.version}` : 'New'}
                </span>
                <span className="text-muted">{latest.title}</span>
                <Icon name="arrowRight" className="size-3.5 text-muted" />
              </Link>
            ) : null}
            <h1
              id="hero-title"
              className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-6xl sm:leading-[1.05]"
            >
              {home.hero.title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-pretty text-muted sm:text-xl">
              {home.hero.subtitle}
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <SmartLink href={site.cta.primary.href} className="btn btn-primary px-6 py-3 text-base">
                {site.cta.primary.label}
                <Icon name="arrowRight" className="size-4" />
              </SmartLink>
              <SmartLink href={site.cta.secondary.href} className="btn btn-secondary px-6 py-3 text-base">
                {site.cta.secondary.label}
              </SmartLink>
            </div>
            <p className="mt-4 text-sm text-muted">{home.hero.note}</p>
          </div>
          <div className="mt-16 sm:mt-20">
            <HeroMockup />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" aria-labelledby="features-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <SectionHeading
          id="features-title"
          eyebrow={home.features.eyebrow}
          title={home.features.title}
          subtitle={home.features.subtitle}
        />
        <div className="mt-14">
          <FeatureGrid features={features} />
        </div>
        <p className="mt-10 text-center">
          <Link href="/features/" className="inline-flex items-center gap-1.5 font-medium text-brand hover:underline">
            Explore all features <Icon name="arrowRight" className="size-4" />
          </Link>
        </p>
      </section>

      {/* How it works */}
      <section id="how-it-works" aria-labelledby="steps-title" className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <SectionHeading id="steps-title" eyebrow={home.steps.eyebrow} title={home.steps.title} />
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {home.steps.items.map((step, index) => (
              <li key={step.title} className="relative rounded-2xl border border-border bg-elevated p-7">
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 items-center justify-center rounded-full bg-brand font-semibold text-brand-fg tabular-nums"
                >
                  {index + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-2 leading-7 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Testimonials */}
      {home.testimonials.length > 0 ? (
        <section aria-labelledby="testimonials-title" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6 sm:pt-24">
          <h2 id="testimonials-title" className="sr-only">
            What teams say
          </h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {home.testimonials.map((item) => (
              <li key={item.name}>
                <figure className="flex h-full flex-col rounded-2xl border border-border bg-elevated p-7">
                  <blockquote className="flex-1 text-lg leading-8 text-pretty">“{item.quote}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex size-10 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand"
                    >
                      {item.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')}
                    </span>
                    <span>
                      <span className="block font-medium">{item.name}</span>
                      <span className="block text-sm text-muted">{item.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Pricing */}
      <section id="pricing" aria-labelledby="pricing-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <SectionHeading
          id="pricing-title"
          eyebrow={home.pricing.eyebrow}
          title={home.pricing.title}
          subtitle={home.pricing.subtitle}
        />
        <div className="mt-12">
          <PricingTable />
        </div>
        <p className="mt-10 text-center">
          <Link href="/pricing/" className="inline-flex items-center gap-1.5 font-medium text-brand hover:underline">
            Compare all plans <Icon name="arrowRight" className="size-4" />
          </Link>
        </p>
      </section>

      {/* Latest changelog */}
      {changelog.length > 0 ? (
        <section aria-labelledby="changelog-title" className="border-y border-border bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                id="changelog-title"
                align="left"
                eyebrow={home.changelog.eyebrow}
                title={home.changelog.title}
                subtitle={home.changelog.subtitle}
              />
              <div className="flex shrink-0 gap-3">
                <a href={RSS_PATH} className="btn btn-secondary">
                  <Icon name="rss" className="size-4" /> RSS
                </a>
                <Link href="/changelog/" className="btn btn-secondary">
                  Full changelog <Icon name="arrowRight" className="size-4" />
                </Link>
              </div>
            </div>
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {changelog.slice(0, 3).map((entry) => (
                <li key={entry.slug}>
                  <ChangelogCard entry={entry} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* FAQ */}
      {faqs.length > 0 ? (
        <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-24">
          <SectionHeading id="faq-title" eyebrow={home.faq.eyebrow} title={home.faq.title} />
          <div className="mt-12">
            <FaqList faqs={faqs} />
          </div>
        </section>
      ) : null}

      <CtaBand />
    </>
  )
}
