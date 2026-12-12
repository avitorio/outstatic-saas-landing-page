import type { Metadata } from 'next'
import { PostCard } from '@/components/post-card'
import { PageHeader } from '@/components/section'
import { site } from '@/config/site'
import { getPosts } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Blog',
  description: `Launch notes, product thinking and guides from the ${site.name} team.`,
  path: '/blog/',
})

export default function BlogPage() {
  const posts = getPosts()
  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Notes from the team"
        subtitle={`Launch notes, product thinking and guides from the ${site.name} team.`}
      />
      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <li key={post.slug}>
              <PostCard post={post} priority={index === 0} />
            </li>
          ))}
        </ul>
        {posts.length === 0 ? <p className="text-center text-muted">No posts yet.</p> : null}
      </div>
    </>
  )
}
