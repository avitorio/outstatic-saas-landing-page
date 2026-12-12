import { Icon } from '@/components/icons'
import { SmartLink } from '@/components/smart-link'
import { pricing, type PricingTier } from '@/config/site'

const money = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: pricing.currency,
  maximumFractionDigits: 0,
})

// Classes that show an element only for one billing period. The toggle is two radio
// buttons, so it works with CSS alone: no JavaScript needed.
const monthlyOnly = 'group-has-[#billing-yearly:checked]:hidden'
const yearlyOnly = 'hidden group-has-[#billing-yearly:checked]:inline'

function Price({ tier }: { tier: PricingTier }) {
  if (!tier.price) {
    return (
      <p className="mt-6 flex items-baseline gap-2">
        <span className="text-4xl font-semibold tracking-tight">Custom</span>
      </p>
    )
  }
  return (
    <div className="mt-6">
      <p className="flex items-baseline gap-2">
        <span className="text-4xl font-semibold tracking-tight tabular-nums">
          <span className={monthlyOnly}>{money.format(tier.price.monthly)}</span>
          <span className={yearlyOnly}>{money.format(tier.price.yearly)}</span>
        </span>
        <span className="text-sm text-muted">{pricing.priceUnit}</span>
      </p>
      <p className="mt-1 text-sm text-muted">
        <span className={monthlyOnly}>Billed monthly</span>
        <span className={yearlyOnly}>Billed yearly</span>
      </p>
    </div>
  )
}

/**
 * Pricing tiers from src/config/site.ts with a monthly/yearly toggle.
 * Render it at most once per page (the radio buttons have fixed ids).
 */
export function PricingTable() {
  const toggle =
    'cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium text-muted transition-colors hover:text-fg'
  return (
    <div className="group">
      <fieldset className="mx-auto flex w-fit items-center gap-1 rounded-full border border-border bg-surface p-1">
        <legend className="sr-only">Billing period</legend>
        <input type="radio" name="billing" id="billing-monthly" value="monthly" defaultChecked className="peer/monthly sr-only" />
        <label
          htmlFor="billing-monthly"
          className={`${toggle} peer-checked/monthly:bg-elevated peer-checked/monthly:text-fg peer-checked/monthly:shadow-sm peer-focus-visible/monthly:outline-2 peer-focus-visible/monthly:outline-brand`}
        >
          Monthly
        </label>
        <input type="radio" name="billing" id="billing-yearly" value="yearly" className="peer/yearly sr-only" />
        <label
          htmlFor="billing-yearly"
          className={`${toggle} peer-checked/yearly:bg-elevated peer-checked/yearly:text-fg peer-checked/yearly:shadow-sm peer-focus-visible/yearly:outline-2 peer-focus-visible/yearly:outline-brand`}
        >
          Yearly <span className="ml-1 text-brand">{pricing.yearlyNote}</span>
        </label>
      </fieldset>

      <ul className="mt-10 grid gap-5 lg:grid-cols-3">
        {pricing.tiers.map((tier: PricingTier) => (
          <li
            key={tier.name}
            className={`relative flex flex-col rounded-2xl border bg-elevated p-7 ${
              tier.featured ? 'border-brand shadow-xl shadow-brand/10 ring-1 ring-brand' : 'border-border'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-semibold">{tier.name}</h3>
              {tier.featured ? (
                <span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand">Recommended</span>
              ) : null}
            </div>
            <p className="mt-2 text-sm leading-6 text-muted">{tier.description}</p>
            <Price tier={tier} />
            <SmartLink
              href={tier.cta.href}
              className={`btn mt-6 w-full ${tier.featured ? 'btn-primary' : 'btn-secondary'}`}
            >
              {tier.cta.label}
              <span className="sr-only"> ({tier.name} plan)</span>
            </SmartLink>
            <ul className="mt-7 space-y-3 text-sm">
              {tier.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand" />
                  {feature}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}
