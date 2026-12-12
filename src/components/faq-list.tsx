import { Icon } from '@/components/icons'
import { Prose } from '@/components/prose'
import type { Faq } from '@/lib/content'

/** Accordion built on <details>/<summary>: keyboard accessible and works without JavaScript. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-elevated">
      {faqs.map((faq) => (
        <details key={faq.slug} id={`faq-${faq.slug}`} className="group px-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-medium [&::-webkit-details-marker]:hidden">
            {faq.title}
            <Icon
              name="chevronDown"
              className="size-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <Prose markdown={faq.content} className="pb-6 text-base text-muted" />
        </details>
      ))}
    </div>
  )
}
