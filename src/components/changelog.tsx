import Link from 'next/link'
import type { ChangelogEntry, Tag } from '@/lib/content'
import { formatDate } from '@/lib/format'

// Badge colors for the tag values in outstatic/content/changelog/schema.json.
// Tags without a style here use the neutral one.
const tagStyles: Record<string, string> = {
  new: 'bg-brand-soft text-brand',
  improved: 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
  fixed: 'bg-amber-500/10 text-amber-800 dark:text-amber-300',
}

export function TagList({ tags }: { tags: Tag[] }) {
  if (tags.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
      {tags.map((tag) => (
        <li
          key={tag.value}
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${tagStyles[tag.value] ?? 'bg-surface text-muted'}`}
        >
          {tag.label}
        </li>
      ))}
    </ul>
  )
}

export function VersionBadge({ version }: { version: string }) {
  if (!version) return null
  return (
    <span className="rounded-md border border-border px-1.5 py-0.5 font-mono text-xs text-muted">v{version}</span>
  )
}

/** Compact changelog card used on the home page. */
export function ChangelogCard({ entry }: { entry: ChangelogEntry }) {
  return (
    <article className="relative flex h-full flex-col rounded-2xl border border-border bg-elevated p-6 transition-colors hover:border-brand/40">
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
        <time dateTime={entry.publishedAt}>{formatDate(entry.publishedAt)}</time>
        <VersionBadge version={entry.version} />
      </div>
      <h3 className="mt-3 text-lg font-semibold">
        <Link href={`/changelog/${entry.slug}/`} className="after:absolute after:inset-0 after:rounded-2xl">
          {entry.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 leading-7 text-muted">{entry.description}</p>
      <div className="mt-4">
        <TagList tags={entry.tags} />
      </div>
    </article>
  )
}
