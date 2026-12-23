import { useState } from 'react'
import Link from 'next/link'
import { Menu } from 'lucide-react'
import SiteLogo from './site-logo'
import ThemeToggle from './theme-toggle'
import LanguageToggle from './language-toggle'
import { useI18n } from '../lib/i18nContext'
import { cn } from '@/lib/utils'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from '@/components/ui/sheet'

function isRouteActive(currentPath, href) {
  if (!currentPath) return false
  const clean = currentPath.split('?')[0].split('#')[0]
  if (href === '/') return clean === '/'
  return clean === href || clean.startsWith(`${href}/`)
}

const NavLink = ({ href, active, children, onClick }) => (
  <Link
    href={href}
    className={cn(
      'relative px-1 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm',
      active
        ? 'text-foreground'
        : 'text-muted-foreground hover:text-foreground'
    )}
    aria-current={active ? 'page' : undefined}
    onClick={onClick}
  >
    <span className="whitespace-nowrap">{children}</span>
    {active && (
      <span
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-brand"
      />
    )}
  </Link>
)

export default function SiteNavbar({ path }) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)

  const links = [
    { href: '/works', label: t('nav.projects', 'Proyectos') },
    { href: '/posts', label: t('nav.posts', 'Publicaciones') },
    { href: '/certificates', label: t('nav.certificates', 'Certificados') },
    { href: '/cv', label: t('nav.cv', 'CV') }
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/95 print:hidden">
      <nav
        aria-label="Principal"
        className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-4 px-5 sm:px-6"
      >
        <SiteLogo />

        {/* Desktop links */}
        <div className="hidden shrink-0 items-center gap-6 md:flex">
          {links.map(link => (
            <NavLink
              key={link.href}
              href={link.href}
              active={isRouteActive(path, link.href)}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <LanguageToggle />
          </div>
          <ThemeToggle />

          {/* Mobile menu */}
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label={t('nav.openMenu', 'Abrir menú')}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground/80 transition-colors hover:border-brand-border hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <Menu className="h-4 w-4" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <SheetHeader>
                  <SheetTitle className="text-left font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {t('nav.menu', 'Menú')}
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-6 flex flex-col gap-1 px-4">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className={cn(
                      'rounded-md px-2 py-2 text-sm font-medium transition-colors',
                      isRouteActive(path, '/')
                        ? 'bg-brand-soft text-brand'
                        : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                    )}
                  >
                    {t('nav.home', 'Inicio')}
                  </Link>
                  {links.map(link => {
                    const active = isRouteActive(path, link.href)
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'rounded-md px-2 py-2 text-sm font-medium transition-colors',
                          active
                            ? 'bg-brand-soft text-brand'
                            : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                        )}
                      >
                        {link.label}
                      </Link>
                    )
                  })}
                  <div className="mt-4 border-t border-border pt-4">
                    <LanguageToggle />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  )
}
