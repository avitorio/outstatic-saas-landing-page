import Image from 'next/image'
import Link from 'next/link'
import { TagList } from '@/components/changelog'
import type { Post } from '@/lib/content'
import { formatDate } from '@/lib/format'

export function PostCard({ post, priority = false }: { post: Post; priority?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-elevated transition-colors hover:border-brand/40">
      {post.coverImage ? (
        <Image
          src={post.coverImage}
          alt=""
          width={1200}
          height={630}
          priority={priority}
          className="aspect-[1200/630] w-full border-b border-border object-cover"
        />
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <TagList tags={post.tags} />
        <h2 className="mt-3 text-xl font-semibold tracking-tight">
          <Link href={`/blog/${post.slug}/`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h2>
        <p className="mt-2 flex-1 leading-7 text-muted">{post.description}</p>
        <p className="mt-5 text-sm text-muted">
          {post.author ? <span>{post.author.name} · </span> : null}
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </p>
      </div>
    </article>
  )
}
