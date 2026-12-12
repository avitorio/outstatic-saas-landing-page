'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useId, useRef, useState } from 'react'
import { Icon } from '@/components/icons'
import { currentState } from '@/components/nav-links'
import type { Link as NavLink } from '@/config/site'

/** Disclosure menu for small screens. Closes on Escape and after navigating. */
export function MobileMenu({ links, cta }: { links: NavLink[]; cta: NavLink[] }) {
  const pathname = usePathname()
  // Remember which page the menu was opened on, so it closes itself after navigation.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const panelId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)

  return (
    <div
      className="md:hidden"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpenOn(null)
          buttonRef.current?.focus()
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="-mr-2 inline-flex size-10 items-center justify-center rounded-lg text-fg hover:bg-surface"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        <Icon name={open ? 'close' : 'menu'} className="size-6" />
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-border bg-bg px-4 pb-6 pt-2 shadow-lg"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-lg px-3 py-3 text-base font-medium hover:bg-surface"
                  aria-current={currentState(pathname, link.href)}
                  onClick={() => setOpenOn(null)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-4 grid gap-3">
          {cta.map((link, index) => (
            <a key={link.href} href={link.href} className={`btn ${index === 0 ? 'btn-secondary' : 'btn-primary'}`}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
