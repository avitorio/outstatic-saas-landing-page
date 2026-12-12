import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { TagList } from '@/components/changelog'
import { Icon } from '@/components/icons'
import { JsonLd } from '@/components/json-ld'
import { Prose } from '@/components/prose'
import { site } from '@/config/site'
import { getPosts } from '@/lib/content'
import { formatDate, readingTime } from '@/lib/format'
import { organizationJsonLd, pageMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/site-url'

// Only published posts get a page. Anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }))
}

type Props = { params: Promise<{ slug: string }> }

const findPost = async (params: Props['params']) => {
  const { slug } = await params
  return getPosts().find((post) => post.slug === slug)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await findPost(params)
  if (!post) return {}
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}/`,
    image: post.coverImage ? { src: post.coverImage, alt: post.title } : undefined,
    type: 'article',
    publishedTime: post.publishedAt,
    authors: post.author ? [post.author.name] : undefined,
    tags: post.tags.map((tag) => tag.label),
  })
}

export default async function BlogPostPage({ params }: Props) {
  const post = await findPost(params)
  if (!post) notFound()

  const url = absoluteUrl(`/blog/${post.slug}/`)
  const more = getPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2)

  return (
    <article className="pt-14 pb-24 sm:pt-20">
      <JsonLd
        data={{
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          url,
          mainEntityOfPage: url,
          image: absoluteUrl(post.coverImage ?? site.ogImage.src),
          datePublished: post.publishedAt,
          dateModified: post.publishedAt,
          inLanguage: site.locale,
          keywords: post.tags.map((tag) => tag.label),
          author: post.author ? { '@type': 'Person', name: post.author.name } : { '@id': absoluteUrl('/#organization') },
          publisher: organizationJsonLd(),
        }}
      />
      <header className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link href="/blog/" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-fg">
          <Icon name="arrowLeft" className="size-4" /> All posts
        </Link>
        <div className="mt-8">
          <TagList tags={post.tags} />
        </div>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{post.title}</h1>
        {post.description ? <p className="mt-5 text-xl leading-8 text-pretty text-muted">{post.description}</p> : null}
        <div className="mt-8 flex items-center gap-3 text-sm">
          {post.author?.picture ? (
            <Image src={post.author.picture} alt="" width={40} height={40} className="size-10 rounded-full" />
          ) : null}
          <div>
            {post.author ? <p className="font-medium">{post.author.name}</p> : null}
            <p className="text-muted">
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> · {readingTime(post.content)} min
              read
            </p>
          </div>
        </div>
      </header>

      {post.coverImage ? (
        <div className="mx-auto mt-12 max-w-5xl px-4 sm:px-6">
          <Image
            src={post.coverImage}
            alt=""
            width={1200}
            height={630}
            priority
            className="aspect-[1200/630] w-full rounded-2xl border border-border object-cover"
          />
        </div>
      ) : null}

      <Prose markdown={post.content} className="mx-auto mt-12 max-w-3xl px-4 sm:px-6" />

      {more.length > 0 ? (
        <aside aria-labelledby="more-posts" className="mx-auto mt-20 max-w-3xl border-t border-border px-4 pt-10 sm:px-6">
          <h2 id="more-posts" className="text-lg font-semibold">
            More from the blog
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {more.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/blog/${item.slug}/`}
                  className="group block h-full rounded-xl border border-border p-5 hover:border-brand/40"
                >
                  <span className="block font-medium group-hover:text-brand">{item.title}</span>
                  <span className="mt-1 block text-sm text-muted">{formatDate(item.publishedAt)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      ) : null}
    </article>
  )
}
