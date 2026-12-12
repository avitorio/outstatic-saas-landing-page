import type { Metadata } from 'next'
import Link from 'next/link'
import { TagList, VersionBadge } from '@/components/changelog'
import { Icon } from '@/components/icons'
import { PageHeader } from '@/components/section'
import { site } from '@/config/site'
import { getChangelog } from '@/lib/content'
import { formatDate } from '@/lib/format'
import { pageMetadata, RSS_PATH } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Changelog',
  description: `New features, improvements and fixes in ${site.name}, newest first.`,
  path: '/changelog/',
})

export default function ChangelogPage() {
  const entries = getChangelog()
  return (
    <>
      <PageHeader
        eyebrow="Changelog"
        title="What’s new"
        subtitle={
          <>
            New features, improvements and fixes in {site.name}. Follow along with the{' '}
            <a href={RSS_PATH} className="inline-flex items-center gap-1 font-medium text-brand hover:underline">
              <Icon name="rss" className="size-4" />
              RSS feed
            </a>
            .
          </>
        }
      />

      <div className="mx-auto max-w-4xl px-4 pb-24 sm:px-6">
        <ol className="relative">
          {entries.map((entry) => (
            <li
              key={entry.slug}
              className="relative grid gap-3 border-t border-border py-10 first:border-t-0 md:grid-cols-[12rem_1fr] md:gap-10"
            >
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted md:flex-col md:items-start">
                <time dateTime={entry.publishedAt}>{formatDate(entry.publishedAt)}</time>
                <VersionBadge version={entry.version} />
              </div>
              <article>
                <h2 className="text-2xl font-semibold tracking-tight">
                  <Link href={`/changelog/${entry.slug}/`} className="hover:text-brand">
                    {entry.title}
                  </Link>
                </h2>
                {entry.description ? <p className="mt-3 text-lg leading-8 text-muted">{entry.description}</p> : null}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <TagList tags={entry.tags} />
                  <Link
                    href={`/changelog/${entry.slug}/`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline"
                  >
                    Read the details<span className="sr-only">: {entry.title}</span>
                    <Icon name="arrowRight" className="size-4" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ol>
        {entries.length === 0 ? <p className="text-center text-muted">No changelog entries yet.</p> : null}
      </div>
    </>
  )
}
