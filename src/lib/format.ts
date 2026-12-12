import { site } from '@/config/site'

const dateFormat = new Intl.DateTimeFormat(site.locale, {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
})

/** "December 2, 2026". Dates are formatted in UTC so the build machine's time zone doesn't matter. */
export const formatDate = (iso: string) => dateFormat.format(new Date(iso))

/** Rough reading time for a Markdown body, in minutes. */
export function readingTime(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 220))
}
