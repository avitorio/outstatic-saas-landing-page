import type { Metadata } from 'next'
import { CtaBand } from '@/components/cta-band'
import { FaqList } from '@/components/faq-list'
import { Icon } from '@/components/icons'
import { PricingTable } from '@/components/pricing-table'
import { PageHeader, SectionHeading } from '@/components/section'
import { home, pricing } from '@/config/site'
import { getFaqs } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Pricing',
  description: `${home.pricing.title}. ${home.pricing.subtitle}`,
  path: '/pricing/',
})

function Cell({ value }: { value: string | boolean }) {
  if (value === true) return <Icon name="check" title="Included" className="mx-auto size-5 text-brand" />
  if (value === false) return <Icon name="minus" title="Not included" className="mx-auto size-5 text-muted" />
  return <>{value}</>
}

export default function PricingPage() {
  const faqs = getFaqs().filter((faq) => faq.showOnPricing)
  return (
    <>
      <PageHeader eyebrow={home.pricing.eyebrow} title={home.pricing.title} subtitle={home.pricing.subtitle} />

      <section aria-labelledby="plans-title" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <h2 id="plans-title" className="sr-only">
          Plans
        </h2>
        <PricingTable />
      </section>

      <section aria-labelledby="compare-title" className="border-y border-border bg-surface">
        <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
          <SectionHeading id="compare-title" title="Compare plans" />
          <div className="mt-10 overflow-x-auto rounded-2xl border border-border bg-elevated">
            <table className="w-full min-w-[36rem] text-sm">
              <caption className="sr-only">Features included in each plan</caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="px-5 py-4 text-left font-medium text-muted">
                    Feature
                  </th>
                  {pricing.tiers.map((tier) => (
                    <th key={tier.name} scope="col" className="px-5 py-4 text-center font-semibold">
                      {tier.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {pricing.comparison.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row" className="px-5 py-3.5 text-left font-normal">
                      {row.feature}
                    </th>
                    {row.values.map((value, index) => (
                      <td key={index} className="px-5 py-3.5 text-center text-muted">
                        <Cell value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {faqs.length > 0 ? (
        <section aria-labelledby="pricing-faq-title" className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <SectionHeading id="pricing-faq-title" eyebrow={home.faq.eyebrow} title="Pricing questions" />
          <div className="mt-10">
            <FaqList faqs={faqs} />
          </div>
        </section>
      ) : null}

      <CtaBand />
    </>
  )
}
