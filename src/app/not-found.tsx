import type { Metadata } from 'next'
import Link from 'next/link'
import { Icon } from '@/components/icons'

// Exported as out/404.html. Next.js adds <meta name="robots" content="noindex"> to it.
export const metadata: Metadata = {
  title: 'Page not found',
}

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center sm:py-32">
      <p className="rounded-full bg-brand-soft px-3 py-1 font-mono text-sm font-medium text-brand">404</p>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">Page not found</h1>
      <p className="mt-4 text-lg leading-8 text-muted">
        The page you’re looking for doesn’t exist or has moved. Try one of these instead:
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn btn-primary">
          <Icon name="arrowLeft" className="size-4" /> Back to home
        </Link>
        <Link href="/changelog/" className="btn btn-secondary">
          Changelog
        </Link>
        <Link href="/blog/" className="btn btn-secondary">
          Blog
        </Link>
      </div>
    </div>
  )
}
