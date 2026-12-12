import Link from 'next/link'
import { Icon } from '@/components/icons'
import { Logo } from '@/components/logo'
import { SmartLink } from '@/components/smart-link'
import { site } from '@/config/site'
import { RSS_PATH } from '@/lib/seo'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Link href="/" className="rounded-md text-lg">
            <Logo />
            <span className="sr-only"> home</span>
          </Link>
          <p className="mt-3 text-sm leading-6 text-muted">{site.tagline}.</p>
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {site.social.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-muted hover:text-fg" rel="me noopener">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={RSS_PATH} className="inline-flex items-center gap-1 text-muted hover:text-fg">
                <Icon name="rss" className="size-4" />
                Changelog RSS
              </a>
            </li>
          </ul>
        </div>
        {site.footer.map((group) => (
          <nav key={group.title} aria-labelledby={`footer-${group.title.toLowerCase()}`}>
            <h2 id={`footer-${group.title.toLowerCase()}`} className="text-sm font-semibold">
              {group.title}
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {group.links.map((link) => (
                <li key={link.href}>
                  <SmartLink href={link.href} className="text-muted hover:text-fg">
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>
            Built with{' '}
            <a href="https://outstatic.com" className="font-medium text-fg underline-offset-4 hover:underline">
              Outstatic
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
