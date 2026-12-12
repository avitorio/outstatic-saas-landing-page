import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'
import { site } from '@/config/site'
import { pageMetadata } from '@/lib/seo'

// Placeholder page: kept out of search results and the sitemap until you replace it.
export const metadata: Metadata = pageMetadata({
  title: 'Terms of service',
  description: `The terms that apply when you use ${site.name}.`,
  path: '/terms/',
  noindex: true,
})

export default function TermsPage() {
  return (
    <LegalPage title="Terms of service">
      <p>These terms describe the agreement between {site.name} and the people and teams who use it.</p>
      <h2>Your account</h2>
      <p>Explain who can create an account, and who is responsible for the activity in a workspace.</p>
      <h2>Trials, plans and billing</h2>
      <p>Describe how trials work, when plans renew, and how upgrades, downgrades and cancellations take effect.</p>
      <h2>Acceptable use</h2>
      <p>List what people may not do with the service.</p>
      <h2>Changes and contact</h2>
      <p>
        Say how you will announce changes to these terms, and how to reach you at{' '}
        <a href="mailto:legal@example.com">legal@example.com</a>.
      </p>
    </LegalPage>
  )
}
