import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import type { CSSProperties, ReactNode } from 'react'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { site } from '@/config/site'
import { pageMetadata } from '@/lib/seo'
import { siteUrl } from '@/lib/site-url'
import './globals.css'

// Defaults for every page. Pages override them with pageMetadata() from src/lib/seo.ts,
// which also sets the canonical URL. The 404 page keeps these defaults, with no canonical.
const defaults = pageMetadata({ path: '/' })

export const metadata: Metadata = {
  ...defaults,
  alternates: { types: defaults.alternates?.types },
  openGraph: { ...defaults.openGraph, url: undefined },
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name}: ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  applicationName: site.name,
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0d12' },
  ],
}

const brandVariables = {
  '--brand-light': site.brandColor.light,
  '--brand-dark': site.brandColor.dark,
} as CSSProperties

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={site.language} className={GeistSans.variable} style={brandVariables}>
      <body className="flex min-h-dvh flex-col bg-bg font-sans text-fg">
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-brand px-4 py-2 font-medium text-brand-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
