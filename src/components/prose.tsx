import { renderMarkdown } from '@/lib/markdown'

/** Renders a Markdown body from Outstatic. The HTML is sanitized in renderMarkdown(). */
export async function Prose({ markdown, className = '' }: { markdown: string; className?: string }) {
  const html = await renderMarkdown(markdown)
  return <div className={`prose ${className}`} dangerouslySetInnerHTML={{ __html: html }} />
}
