import rehypeSanitize from 'rehype-sanitize'
import rehypeStringify from 'rehype-stringify'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import { unified } from 'unified'

/**
 * Markdown -> HTML at build time. GitHub-flavored Markdown (tables, task lists,
 * strikethrough, autolinks). Raw HTML in Markdown is dropped and the output is
 * sanitized (no scripts, event handlers or javascript: links), so the result is safe
 * to render with dangerouslySetInnerHTML.
 */
const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeSanitize)
  .use(rehypeStringify)

export async function renderMarkdown(markdown: string): Promise<string> {
  return String(await processor.process(markdown))
}
