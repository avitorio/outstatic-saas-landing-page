import { SmartLink } from '@/components/smart-link'
import { home, site } from '@/config/site'

/** Closing call-to-action band. */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="px-4 py-20 sm:px-6 sm:py-24">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-brand px-6 py-14 text-center text-brand-fg sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(50%_80%_at_50%_0%,rgb(255_255_255/0.18),transparent)]"
        />
        <div className="relative">
          <h2 id="cta-title" className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {home.finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-pretty opacity-90">{home.finalCta.subtitle}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <SmartLink
              href={site.cta.primary.href}
              className="btn bg-brand-fg text-brand shadow-sm hover:opacity-90 focus-visible:outline-brand-fg"
            >
              {site.cta.primary.label}
            </SmartLink>
            <SmartLink
              href={site.cta.sales.href}
              className="btn border border-current/30 text-brand-fg hover:bg-brand-fg/10 focus-visible:outline-brand-fg"
            >
              {site.cta.sales.label}
            </SmartLink>
          </div>
        </div>
      </div>
    </section>
  )
}
