import { site } from '@/config/site'
import { getChangelog } from '@/lib/content'
import { renderMarkdown } from '@/lib/markdown'
import { RSS_PATH } from '@/lib/seo'
import { absoluteUrl, siteUrl } from '@/lib/site-url'

// Built once at build time into out/changelog/rss.xml.
export const dynamic = 'force-static'

const escapeXml = (value: string) =>
  value.replace(/[<>&'"]/g, (char) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[char]!)

// Feed readers don't know the site's address, so make root-relative links absolute.
const absoluteLinks = (html: string) => html.replace(/(href|src)="\/(?!\/)/g, `$1="${siteUrl}/`)

const cdata = (value: string) => `<![CDATA[${value.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`

export async function GET() {
  const entries = getChangelog()
  const items = await Promise.all(
    entries.map(async (entry) => {
      const url = absoluteUrl(`/changelog/${entry.slug}/`)
      const title = entry.version ? `${entry.title} (v${entry.version})` : entry.title
      return [
        '    <item>',
        `      <title>${escapeXml(title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${new Date(entry.publishedAt).toUTCString()}</pubDate>`,
        entry.description ? `      <description>${escapeXml(entry.description)}</description>` : '',
        ...entry.tags.map((tag) => `      <category>${escapeXml(tag.label)}</category>`),
        `      <content:encoded>${cdata(absoluteLinks(await renderMarkdown(entry.content)))}</content:encoded>`,
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n')
    }),
  )

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${escapeXml(`${site.name} changelog`)}</title>
    <link>${escapeXml(absoluteUrl('/changelog/'))}</link>
    <description>${escapeXml(`New features, improvements and fixes in ${site.name}.`)}</description>
    <language>${site.locale}</language>
    <atom:link href="${escapeXml(absoluteUrl(RSS_PATH))}" rel="self" type="application/rss+xml" />
${entries[0] ? `    <lastBuildDate>${new Date(entries[0].publishedAt).toUTCString()}</lastBuildDate>\n` : ''}${items.join('\n')}
  </channel>
</rss>
`

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
