import Link from 'next/link'
import { Logo } from '@/components/logo'
import { MobileMenu } from '@/components/mobile-menu'
import { NavLinks } from '@/components/nav-links'
import { site } from '@/config/site'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur supports-[backdrop-filter]:bg-bg/70">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" className="rounded-md text-lg">
          <Logo />
          <span className="sr-only"> home</span>
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <NavLinks links={site.nav} />
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <a href={site.cta.signIn.href} className="btn px-3 text-muted hover:text-fg">
            {site.cta.signIn.label}
          </a>
          <a href={site.cta.primary.href} className="btn btn-primary">
            {site.cta.primary.label}
          </a>
        </div>
        <MobileMenu links={site.nav} cta={[site.cta.signIn, site.cta.primary]} />
      </div>
    </header>
  )
}
