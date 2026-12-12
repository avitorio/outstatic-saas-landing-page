import type { MetadataRoute } from 'next'
import { getChangelog, getPosts } from '@/lib/content'
import { absoluteUrl } from '@/lib/site-url'

// Built once at build time into out/sitemap.xml. Only published documents are listed.
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const changelog = getChangelog()
  const posts = getPosts()

  return [
    { url: absoluteUrl('/'), changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/features/'), changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/pricing/'), changeFrequency: 'monthly', priority: 0.8 },
    { url: absoluteUrl('/changelog/'), lastModified: changelog[0]?.publishedAt, changeFrequency: 'weekly', priority: 0.6 },
    ...changelog.map((entry) => ({
      url: absoluteUrl(`/changelog/${entry.slug}/`),
      lastModified: entry.publishedAt,
      priority: 0.5,
    })),
    { url: absoluteUrl('/blog/'), lastModified: posts[0]?.publishedAt, changeFrequency: 'weekly', priority: 0.6 },
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}/`),
      lastModified: post.publishedAt,
      priority: 0.5,
    })),
  ]
}
