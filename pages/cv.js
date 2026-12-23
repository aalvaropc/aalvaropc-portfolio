import { ArrowUpRight, Mail, MapPin, Printer } from 'lucide-react'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import Layout from '../components/layouts/article'
import { siteConfig } from '../data/site'
import { profile, certificates } from '../data/profile'
import { getVisibleProjects } from '../data/projects'
import { useI18n } from '../lib/i18nContext'

export default function CvPage() {
  const { t, pick } = useI18n()
  const visibleProjects = getVisibleProjects()

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print()
    }
  }

  return (
    <Layout title={t('cv.title', 'Curriculum Vitae')}>
      {/* Action bar hidden in print */}
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {t('cv.title', 'Curriculum Vitae')}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t(
              'cv.subtitle',
              'Generado desde los mismos datos actualizados del portafolio.'
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          {t('cv.print', 'Imprimir / Guardar PDF')}
        </button>
      </div>

      {/* Printable Resume Sheet */}
      <div className="space-y-8 border-t border-border pt-8 print:border-0 print:bg-white print:p-0">
        {/* Header */}
        <header className="border-b border-border pb-6">
          <h2 className="text-3xl font-medium tracking-tight text-foreground">
            {siteConfig.fullName}
          </h2>
          <p className="mt-1 text-base font-medium text-brand">
            {pick(profile.role)}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              {pick(siteConfig.location)} ({siteConfig.timezone})
            </span>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1.5 hover:text-brand"
            >
              <Mail className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              {siteConfig.email}
            </a>
            <a
              href="https://github.com/aalvaropc"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-brand"
            >
              <FiGithub className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              github.com/aalvaropc
            </a>
            <a
              href="https://www.linkedin.com/in/aalvarop-pe/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-brand"
            >
              <FiLinkedin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              linkedin.com/in/aalvarop-pe
            </a>
          </div>
        </header>

        {/* Summary */}
        <section className="print-avoid-break">
          <h3 className="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-brand">
            {t('cv.summary', 'Resumen')}
          </h3>
          <p className="text-sm leading-relaxed text-foreground/85">
            {pick(profile.summary)}
          </p>
        </section>

        {/* Experience */}
        <section>
          <h3 className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-brand">
            {t('cv.experience', 'Experiencia')}
          </h3>
          <div className="space-y-5">
            {profile.experience.map(job => (
              <div
                key={job.id}
                className="print-avoid-break grid gap-1 border-t border-border pt-4 first:border-t-0 first:pt-0 sm:grid-cols-[11rem_1fr] sm:gap-6"
              >
                <p className="font-mono text-xs tabular-nums text-muted-foreground sm:pt-0.5">
                  {pick(job.period)}
                </p>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {pick(job.position)} · {job.company}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/80">
                    {pick(job.description)}
                  </p>
                  {job.technologies?.length > 0 && (
                    <p className="mt-1.5 font-mono text-[11px] text-muted-foreground">
                      {job.technologies.join(' · ')}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        {visibleProjects.length > 0 && (
          <section>
            <h3 className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-brand">
              {t('cv.projects', 'Proyectos seleccionados')}
            </h3>
            <div className="space-y-4">
              {visibleProjects.map(project => (
                <div
                  key={project.id}
                  className="print-avoid-break border-t border-border pt-4 first:border-t-0 first:pt-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground">
                      {pick(project.title)}
                    </p>
                    <a
                      href={project.meta.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-mono text-[11px] text-brand hover:underline"
                    >
                      {project.meta.repository.replace('https://', '')}
                      <ArrowUpRight className="h-3 w-3 no-print" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/80">
                    {pick(project.description)}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-muted-foreground">
                    {project.technologies.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Stack */}
        <section className="print-avoid-break">
          <h3 className="mb-3 font-mono text-xs font-medium uppercase tracking-widest text-brand">
            {t('cv.stack', 'Stack técnico')}
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {profile.stack.map(group => (
              <div key={group.id}>
                <p className="text-xs font-semibold text-foreground">
                  {pick(group.label)}
                </p>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  {group.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        {certificates.length > 0 && (
          <section className="print-avoid-break">
            <h3 className="mb-3 font-mono text-xs font-medium uppercase tracking-widest text-brand">
              {t('cv.certifications', 'Certificaciones')}
            </h3>
            <ul className="space-y-2 text-sm">
              {certificates.map(cert => (
                <li
                  key={cert.id}
                  className="flex flex-wrap items-baseline justify-between gap-2"
                >
                  <span className="font-medium text-foreground">
                    {cert.title} · {cert.issuer}
                    {cert.date ? ` (${cert.date})` : ''}
                  </span>
                  {cert.badgeUrl && (
                    <a
                      href={cert.badgeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-brand hover:underline"
                    >
                      Credly
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </Layout>
  )
}
