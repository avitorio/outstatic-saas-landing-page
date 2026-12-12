'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { Link as NavLink } from '@/config/site'

const trim = (path: string) => path.replace(/\/+$/, '') || '/'

/** aria-current value for a nav link: "page" on the page itself, "true" inside its section. */
export function currentState(pathname: string, href: string): 'page' | 'true' | undefined {
  const page = trim(pathname)
  const target = trim(href)
  if (page === target) return 'page'
  return target !== '/' && page.startsWith(`${target}/`) ? 'true' : undefined
}

/** Desktop navigation. */
export function NavLinks({ links }: { links: NavLink[] }) {
  const pathname = usePathname()
  return (
    <ul className="flex items-center gap-1">
      {links.map((link) => {
        const current = currentState(pathname, link.href)
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={current}
              className={`rounded-lg px-3 py-2 text-[0.9375rem] font-medium transition-colors hover:text-fg ${current ? 'text-fg' : 'text-muted'}`}
            >
              {link.label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
