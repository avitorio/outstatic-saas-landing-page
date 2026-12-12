import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { TagList, VersionBadge } from '@/components/changelog'
import { Icon } from '@/components/icons'
import { Prose } from '@/components/prose'
import { getChangelog } from '@/lib/content'
import { formatDate } from '@/lib/format'
import { pageMetadata } from '@/lib/seo'

// Only published entries get a page. Anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return getChangelog().map((entry) => ({ slug: entry.slug }))
}

type Props = { params: Promise<{ slug: string }> }

const findEntry = async (params: Props['params']) => {
  const { slug } = await params
  return getChangelog().find((entry) => entry.slug === slug)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = await findEntry(params)
  if (!entry) return {}
  return pageMetadata({
    title: entry.version ? `${entry.title} (v${entry.version})` : entry.title,
    description: entry.description,
    path: `/changelog/${entry.slug}/`,
    type: 'article',
    publishedTime: entry.publishedAt,
    tags: entry.tags.map((tag) => tag.label),
  })
}

export default async function ChangelogEntryPage({ params }: Props) {
  const entry = await findEntry(params)
  if (!entry) notFound()

  const entries = getChangelog()
  const index = entries.findIndex((item) => item.slug === entry.slug)
  const newer = entries[index - 1]
  const older = entries[index + 1]

  return (
    <article className="mx-auto max-w-3xl px-4 pt-14 pb-24 sm:px-6 sm:pt-20">
      <Link href="/changelog/" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-fg">
        <Icon name="arrowLeft" className="size-4" /> All updates
      </Link>
      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
          <time dateTime={entry.publishedAt}>{formatDate(entry.publishedAt)}</time>
          <VersionBadge version={entry.version} />
        </div>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{entry.title}</h1>
        {entry.description ? <p className="mt-5 text-xl leading-8 text-muted">{entry.description}</p> : null}
        <div className="mt-6">
          <TagList tags={entry.tags} />
        </div>
      </header>
      <Prose markdown={entry.content} className="mt-10 border-t border-border pt-10" />

      <nav aria-label="More updates" className="mt-16 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
        {older ? (
          <Link href={`/changelog/${older.slug}/`} className="group rounded-xl border border-border p-4 hover:border-brand/40">
            <span className="text-sm text-muted">Previous update</span>
            <span className="mt-1 block font-medium group-hover:text-brand">{older.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {newer ? (
          <Link
            href={`/changelog/${newer.slug}/`}
            className="group rounded-xl border border-border p-4 text-right hover:border-brand/40"
          >
            <span className="text-sm text-muted">Next update</span>
            <span className="mt-1 block font-medium group-hover:text-brand">{newer.title}</span>
          </Link>
        ) : null}
      </nav>
    </article>
  )
}
