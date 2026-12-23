import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { useI18n } from '../lib/i18nContext'
import { siteConfig } from '../data/site'
import { profile, certificates } from '../data/profile'
import { getVisibleProjects } from '../data/projects'
import Reveal from '../components/reveal'
import TechWave from '../components/tech-wave'
import CopyEmailButton from '../components/copy-email-button'
import { ProjectCard } from '../components/project-card'
import { cn } from '@/lib/utils'

const socialIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  email: FiMail
}

function SectionHeading({ title, href, linkLabel }) {
  return (
    <div className="mb-6 flex items-baseline justify-between gap-4">
      <h2 className="text-lg font-medium tracking-tight text-foreground sm:text-xl">
        {title}
      </h2>
      {href && linkLabel && (
        <Link
          href={href}
          className="group inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
        >
          <span>{linkLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  )
}

const Page = () => {
  const { locale, t, pick } = useI18n()

  const visibleProjects = getVisibleProjects()
  const featuredProjects = visibleProjects.slice(0, 3)
  const primaryCert = certificates[0]

  return (
    <div className="flex flex-col">
      {/* Hero — compact & airy over full-bleed 3D Tech Blue wave field */}
      <section className="relative pb-12 pt-8 sm:pb-16 sm:pt-12">
        <TechWave className="pointer-events-none absolute left-1/2 -top-20 h-[440px] w-screen -translate-x-1/2 opacity-95 sm:h-[520px] [mask-image:linear-gradient(to_bottom,black_68%,transparent_100%)]" />

        <div className="relative z-10 max-w-2xl">
          {profile.availability.active && (
            <Reveal>
              <p className="mb-5 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-55" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
                </span>
                <span>{pick(profile.availability.label)}</span>
              </p>
            </Reveal>
          )}

          <Reveal delay={0.04}>
            <h1 className="text-4xl font-medium leading-[1.05] tracking-[-0.035em] text-foreground sm:text-5xl">
              {t('common.name', siteConfig.name)}
            </h1>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-2.5 text-lg font-normal tracking-tight text-brand">
              {pick(profile.role)}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-foreground/80">
              {pick(profile.summary)}
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/works"
                className="inline-flex items-center gap-1.5 rounded-sm bg-brand px-4 py-2 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {t('hero.viewProjects', 'Ver proyectos')}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
              >
                {t('hero.contact', 'Contáctame')}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <div className="flex items-center gap-0.5 sm:ml-1">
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
                      className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  )
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Featured Projects — sleek 3-col row, every project with real screenshot */}
      {featuredProjects.length > 0 && (
        <section className="mt-16">
          <Reveal>
            <SectionHeading
              title={t('sections.featuredProjects', 'Proyectos destacados')}
              href="/works"
              linkLabel={`${t('works.viewAll', 'Ver todos')} (${visibleProjects.length})`}
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.04} className="flex">
                <ProjectCard
                  project={project}
                  locale={locale}
                  className="w-full"
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Experience — slim hairline rows */}
      <section className="mt-16">
        <Reveal>
          <SectionHeading title={t('experience.title', 'Experiencia')} />
        </Reveal>
        <div className="flex flex-col">
          {profile.experience.map((job, i) => (
            <Reveal key={job.id} delay={i * 0.03}>
              <div
                className={cn(
                  'grid grid-cols-1 gap-y-1 border-t border-border py-4 sm:grid-cols-[11rem_1fr] sm:gap-x-6',
                  i === profile.experience.length - 1 && 'border-b'
                )}
              >
                <div className="font-mono text-xs tabular-nums text-muted-foreground sm:pt-0.5">
                  {pick(job.period)}
                </div>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <h3 className="text-sm font-medium text-foreground">
                      {pick(job.position)}
                    </h3>
                    <span
                      className="text-muted-foreground/60"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                    <span className="text-sm text-foreground/80">
                      {job.company}
                    </span>
                    {job.active && (
                      <span className="font-mono text-[11px] font-medium text-brand">
                        ({t('experience.current', 'Actual')})
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {pick(job.description)}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stack — slim 4-row hairline table */}
      <section className="mt-16">
        <Reveal>
          <SectionHeading title={t('sections.stack', 'Stack técnico')} />
        </Reveal>
        <div className="flex flex-col">
          {profile.stack.map((group, i) => (
            <Reveal key={group.id} delay={i * 0.03}>
              <div
                className={cn(
                  'grid grid-cols-1 gap-y-1 border-t border-border py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-x-6',
                  i === profile.stack.length - 1 && 'border-b'
                )}
              >
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-brand sm:pt-0.5">
                  {pick(group.label)}
                </h3>
                <p className="text-sm text-foreground/85">
                  {group.items.join(' · ')}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Certifications — single compact hairline row */}
      {primaryCert && (
        <section className="mt-14">
          <Reveal>
            <SectionHeading
              title={t('sections.certifications', 'Certificaciones')}
              href="/certificates"
              linkLabel={t('certificates.viewAll', 'Ver certificados')}
            />
          </Reveal>
          <Reveal delay={0.03}>
            <a
              href={primaryCert.badgeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 border-y border-border py-4 transition-colors hover:border-brand-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
            >
              <div className="flex items-center gap-3.5">
                <Image
                  src={primaryCert.image}
                  alt={primaryCert.title}
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0 object-contain"
                />
                <div>
                  <h3 className="text-sm font-medium text-foreground transition-colors group-hover:text-brand">
                    {primaryCert.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {primaryCert.issuer}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-brand">
                {t('certificates.viewBadge', 'Ver credencial')}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          </Reveal>
        </section>
      )}

      {/* Contact — compact single-row closing band */}
      <section className="mt-16 border-t border-border pt-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-medium tracking-tight text-foreground">
                {t(
                  'contactMe.heading',
                  '¿Tienes un proyecto técnico o una oportunidad en mente?'
                )}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {t(
                  'contactMe.description',
                  'Hablemos sobre sistemas backend, arquitectura distribuida o ingeniería de IA. Suelo responder rápido.'
                )}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-brand px-4 py-2 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {siteConfig.email}
              </a>
              <CopyEmailButton
                email={siteConfig.email}
                copyLabel={t('actions.copyEmail', 'Copiar correo')}
                copiedLabel={t('actions.copied', 'Correo copiado')}
                className="rounded-sm px-3.5 py-2"
              />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}

export default Page
