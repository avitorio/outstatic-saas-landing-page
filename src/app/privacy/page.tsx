import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'
import { site } from '@/config/site'
import { pageMetadata } from '@/lib/seo'

// Placeholder page: kept out of search results and the sitemap until you replace it.
export const metadata: Metadata = pageMetadata({
  title: 'Privacy policy',
  description: `How ${site.name} collects and uses personal information.`,
  path: '/privacy/',
  noindex: true,
})

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <p>
        This page explains what information {site.name} collects, why we collect it and what we do with it. Write it in
        plain language and keep it up to date.
      </p>
      <h2>Information we collect</h2>
      <p>Describe the account, usage and integration data your product stores, and where it comes from.</p>
      <h2>How we use it</h2>
      <p>List the purposes: running the service, support, security, billing and product improvements.</p>
      <h2>Sharing and retention</h2>
      <p>Name the kinds of service providers you use, and say how long you keep data after an account is closed.</p>
      <h2>Your choices</h2>
      <p>
        Explain how people can access, export or delete their data, and how to contact you at{' '}
        <a href="mailto:privacy@example.com">privacy@example.com</a>.
      </p>
    </LegalPage>
  )
}
