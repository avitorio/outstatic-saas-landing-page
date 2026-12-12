import Link from 'next/link'
import type { ComponentProps } from 'react'

/**
 * next/link for site paths, a plain <a> for external, mailto: and other absolute URLs
 * (like the placeholder sign-up links in src/config/site.ts).
 */
export function SmartLink({ href, ...props }: Omit<ComponentProps<'a'>, 'href'> & { href: string }) {
  if (href.startsWith('/') && !href.startsWith('//')) return <Link href={href} {...props} />
  return <a href={href} {...props} />
}
