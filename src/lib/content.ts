/**
 * Reads the Markdown documents Outstatic stores in outstatic/content/<collection>/.
 *
 * Runs at build time only (server components, generateStaticParams, sitemap, RSS).
 * Documents with any status other than "published" are dropped here, so drafts never
 * reach a page, the sitemap or the feed.
 *
 * Frontmatter is parsed with `yaml`, the same library the Outstatic dashboard uses to
 * write it, so quoted and unquoted values read the same way.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'
import { isFeatureIcon, type FeatureIcon } from '@/components/icons'

const CONTENT_DIR = join(process.cwd(), 'outstatic', 'content')
const MARKDOWN_FILE = /\.mdx?$/

export type Author = { name: string; picture?: string }
export type Tag = { label: string; value: string }

type BaseDocument = {
  slug: string
  title: string
  publishedAt: string
  author?: Author
  /** Markdown body, without the frontmatter. */
  content: string
}

export type Feature = BaseDocument & { description: string; icon: FeatureIcon; order: number }
export type ChangelogEntry = BaseDocument & { version: string; description: string; tags: Tag[] }
export type Faq = BaseDocument & { order: number; showOnPricing: boolean }
export type Post = BaseDocument & { description: string; coverImage?: string; tags: Tag[] }

type Frontmatter = Record<string, unknown>
type RawDocument = { file: string; slug: string; data: Frontmatter; content: string }

function readCollection(collection: string): RawDocument[] {
  const folder = join(CONTENT_DIR, collection)
  if (!existsSync(folder)) return []
  return readdirSync(folder)
    .filter((name) => MARKDOWN_FILE.test(name))
    .map((name) => {
      const file = join('outstatic/content', collection, name)
      const text = readFileSync(join(folder, name), 'utf8')
      const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/)
      let data: unknown = {}
      try {
        data = match ? parse(match[1]) : {}
      } catch (error) {
        throw new Error(`Invalid frontmatter in ${file}: ${(error as Error).message}`)
      }
      return {
        file,
        // Like Outstatic, the file name is the slug.
        slug: name.replace(MARKDOWN_FILE, ''),
        data: data && typeof data === 'object' ? (data as Frontmatter) : {},
        content: match ? text.slice(match[0].length) : text,
      }
    })
    .filter((doc) => doc.data.status === 'published')
}

const text = (value: unknown): string =>
  value instanceof Date ? value.toISOString() : typeof value === 'string' || typeof value === 'number' ? String(value).trim() : ''

const number = (value: unknown, fallback: number): number => {
  const parsed = typeof value === 'number' ? value : Number.parseFloat(text(value))
  return Number.isFinite(parsed) ? parsed : fallback
}

function tags(value: unknown): Tag[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((tag) => {
    if (typeof tag === 'string' && tag.trim()) return [{ label: tag.trim(), value: tag.trim() }]
    if (tag && typeof tag === 'object') {
      const { label, value: tagValue } = tag as Record<string, unknown>
      if (text(tagValue)) return [{ label: text(label) || text(tagValue), value: text(tagValue) }]
    }
    return []
  })
}

function author(value: unknown): Author | undefined {
  if (!value || typeof value !== 'object') return undefined
  const { name, picture } = value as Record<string, unknown>
  return text(name) ? { name: text(name), picture: text(picture) || undefined } : undefined
}

function base(doc: RawDocument): BaseDocument {
  const title = text(doc.data.title)
  if (!title) throw new Error(`Missing "title" in ${doc.file}`)
  const publishedAt = text(doc.data.publishedAt)
  if (Number.isNaN(Date.parse(publishedAt))) throw new Error(`Missing or invalid "publishedAt" in ${doc.file}`)
  return { slug: doc.slug, title, publishedAt, author: author(doc.data.author), content: doc.content }
}

const newestFirst = (a: BaseDocument, b: BaseDocument) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
const byOrder = (a: { order: number; title: string }, b: { order: number; title: string }) =>
  a.order - b.order || a.title.localeCompare(b.title)

export function getFeatures(): Feature[] {
  return readCollection('features')
    .map((doc) => {
      const icon = text(doc.data.icon)
      return {
        ...base(doc),
        description: text(doc.data.description),
        icon: isFeatureIcon(icon) ? icon : 'sparkles',
        order: number(doc.data.order, 100),
      }
    })
    .sort(byOrder)
}

export function getChangelog(): ChangelogEntry[] {
  return readCollection('changelog')
    .map((doc) => ({
      ...base(doc),
      version: text(doc.data.version),
      description: text(doc.data.description),
      tags: tags(doc.data.tags),
    }))
    .sort(newestFirst)
}

export function getFaqs(): Faq[] {
  return readCollection('faq')
    .map((doc) => ({
      ...base(doc),
      order: number(doc.data.order, 100),
      showOnPricing: doc.data.showOnPricing === true || doc.data.showOnPricing === 'true',
    }))
    .sort(byOrder)
}

export function getPosts(): Post[] {
  return readCollection('posts')
    .map((doc) => ({
      ...base(doc),
      description: text(doc.data.description),
      coverImage: text(doc.data.coverImage) || undefined,
      tags: tags(doc.data.tags),
    }))
    .sort(newestFirst)
}
