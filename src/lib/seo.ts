import type { Metadata } from 'next'
import { site } from '@/config/site'
import { absoluteUrl } from '@/lib/site-url'

export const RSS_PATH = '/changelog/rss.xml'

type PageMetadataOptions = {
  /** Page title. The layout's template adds " | <site name>". Omit for the home page. */
  title?: string
  /** Falls back to the site description when empty. */
  description?: string
  /** Site path with a trailing slash, e.g. `/pricing/`. Used for the canonical URL. */
  path: string
  /** Social image path (1200×630 works best). Defaults to the site's OG image. */
  image?: { src: string; alt: string; width?: number; height?: number }
  type?: 'website' | 'article'
  publishedTime?: string
  authors?: string[]
  tags?: string[]
  noindex?: boolean
}

/**
 * Full metadata for a page. Next.js replaces (rather than merges) nested objects like
 * `openGraph` from the layout, so every page sets all of them through this helper.
 * Relative URLs are made absolute with `metadataBase` (see src/app/layout.tsx).
 */
export function pageMetadata({
  title,
  description: pageDescription,
  path,
  image,
  type = 'website',
  publishedTime,
  authors,
  tags,
  noindex,
}: PageMetadataOptions): Metadata {
  const description = pageDescription || site.description
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name}: ${site.tagline}`
  const ogImage = image
    ? { url: image.src, alt: image.alt, width: image.width ?? 1200, height: image.height ?? 630 }
    : { url: site.ogImage.src, alt: site.ogImage.alt, width: site.ogImage.width, height: site.ogImage.height }

  return {
    title: title ?? { absolute: fullTitle },
    description,
    alternates: {
      canonical: path,
      types: { 'application/rss+xml': [{ url: RSS_PATH, title: `${site.name} changelog` }] },
    },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: site.locale.replace('-', '_'),
      title: fullTitle,
      description,
      images: [ogImage],
      ...(type === 'article' ? { publishedTime, authors, tags } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [{ url: ogImage.url, alt: ogImage.alt }],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}

export const organizationJsonLd = () => ({
  '@type': 'Organization',
  '@id': absoluteUrl('/#organization'),
  name: site.name,
  url: absoluteUrl('/'),
  logo: absoluteUrl('/apple-touch-icon.png'),
  sameAs: site.social.map((link) => link.href),
})
