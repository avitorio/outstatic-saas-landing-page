import type { ReactNode } from 'react'
import { PageHeader } from '@/components/section'

/** Layout for the placeholder privacy and terms pages. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} />
      <div className="mx-auto max-w-3xl px-4 pb-24 sm:px-6">
        <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:text-amber-200">
          This is placeholder text, not legal advice. Replace it with your own policy before you launch.
        </p>
        <div className="prose mt-10">{children}</div>
      </div>
    </>
  )
}
