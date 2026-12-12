import { site } from '@/config/site'

/**
 * The public URL of the site, used for absolute URLs only: canonical links, Open Graph
 * and Twitter images, sitemap.xml, robots.txt and the changelog RSS feed.
 *
 * Resolved at build time from the first valid value of:
 *   1. SITE_URL                       (set this in production)
 *   2. NEXT_PUBLIC_SITE_URL
 *   3. VERCEL_PROJECT_PRODUCTION_URL  (Vercel, a domain without protocol: https:// is added)
 *   4. URL                            (Netlify)
 *   5. CF_PAGES_URL                   (Cloudflare Pages, the URL of that deployment)
 *   6. `url` in src/config/site.ts
 *   7. http://localhost:3000
 */
function normalize(value: string | undefined): string | undefined {
  const trimmed = value?.trim()
  if (!trimmed) return undefined
  try {
    // The site is served from the root of its domain, so only the origin is kept.
    return new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`).origin
  } catch {
    return undefined
  }
}

function resolveSiteUrl(): string {
  const candidates = [
    process.env.SITE_URL,
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.URL,
    process.env.CF_PAGES_URL,
    site.url,
  ]
  for (const candidate of candidates) {
    const url = normalize(candidate)
    if (url) return url
  }
  return 'http://localhost:3000'
}

export const siteUrl = resolveSiteUrl()

/** Turns a site path like `/blog/hello/` into an absolute URL. */
export function absoluteUrl(path = '/'): string {
  return new URL(path, `${siteUrl}/`).toString()
}
