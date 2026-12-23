import Link from 'next/link'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { siteConfig } from '../data/site'
import { useI18n } from '../lib/i18nContext'

const socialIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  email: FiMail
}

export default function SiteFooter() {
  const { t, pick } = useI18n()

  const navLinks = [
    { href: '/works', label: t('nav.projects', 'Proyectos') },
    { href: '/posts', label: t('nav.posts', 'Publicaciones') },
    { href: '/certificates', label: t('nav.certificates', 'Certificados') },
    { href: '/cv', label: t('nav.cv', 'CV') }
  ]

  return (
    <footer className="mt-16 border-t border-border py-8 print:hidden">
      <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
        <p className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name} ·{' '}
          {pick(siteConfig.location)}
        </p>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
        >
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          {siteConfig.socials.map(({ id, href, label }) => {
            const Icon = socialIcons[id]
            const isEmail = href.startsWith('mailto:')
            return (
              <a
                key={label}
                href={href}
                target={isEmail ? undefined : '_blank'}
                rel={isEmail ? undefined : 'noopener noreferrer'}
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-brand-soft hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            )
          })}
        </div>
      </div>
    </footer>
  )
}
