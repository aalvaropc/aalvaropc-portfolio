import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react'
import { FiGithub } from 'react-icons/fi'
import Layout from '../../components/layouts/article'
import { WorkImage } from '../../components/work'
import ImageLightbox from '../../components/image-lightbox'
import { useI18n } from '../../lib/i18nContext'
import {
  projects,
  getProjectBySlug,
  getVisibleProjects
} from '../../data/projects'

export async function getStaticPaths() {
  return {
    paths: projects.map(project => ({ params: { slug: project.id } })),
    fallback: false
  }
}

export async function getStaticProps({ params }) {
  const project = getProjectBySlug(params.slug)
  if (!project) {
    return { notFound: true }
  }
  return {
    props: {
      slug: params.slug
    }
  }
}

export default function WorkDetailPage({ slug }) {
  const { locale, t, pick } = useI18n()
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const project = getProjectBySlug(slug)
  if (!project) {
    return (
      <Layout title="Not Found">
        <p className="text-muted-foreground">Proyecto no encontrado.</p>
      </Layout>
    )
  }

  const visible = getVisibleProjects()
  const currentIndex = visible.findIndex(item => item.id === project.id)
  const nextProject =
    visible.length > 1
      ? visible[(currentIndex + 1) % visible.length]
      : null

  const title = pick(project.title)
  const category = pick(project.category)
  const description = pick(project.fullDescription)
  const platform = pick(project.meta.platform)
  const features = project.features?.[locale] || project.features?.es || []
  const images = (project.images || []).map(image => ({
    ...image,
    caption: pick(image.caption)
  }))

  return (
    <Layout title={title}>
      <article className="space-y-10">
        {/* Header & Breadcrumb */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/works"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t('nav.projects', 'Proyectos')}
            </Link>
            <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider">
              <span className="text-brand">{category}</span>
              <span className="text-muted-foreground/60" aria-hidden="true">
                /
              </span>
              <span className="tabular-nums text-muted-foreground">
                {project.year}
              </span>
            </div>
          </div>

          <h1 className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
            {title}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-foreground/80 sm:text-lg">
            {description}
          </p>

          {/* Action bar */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            {project.meta.repository && (
              <a
                href={project.meta.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-brand px-4 py-2.5 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <FiGithub className="h-4 w-4" aria-hidden="true" />
                {t('work.repository', 'Repositorio')}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.meta.demo && (
              <a
                href={project.meta.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-b border-border py-1 text-sm font-medium text-foreground transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                {t('work.demo', 'Demo en vivo')}
              </a>
            )}
          </div>
        </header>

        {/* Key Facts & Specs — crisp hairline strip */}
        <section aria-labelledby="highlights-heading" className="space-y-6">
          <h2 id="highlights-heading" className="sr-only">
            {t('work.highlights', 'Datos clave')}
          </h2>
          {project.highlights?.length > 0 && (
            <dl className="grid grid-cols-1 gap-6 border-y border-border py-6 sm:grid-cols-3">
              {project.highlights.map((item, idx) => (
                <div key={idx}>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {pick(item.label)}
                  </dt>
                  <dd className="mt-1.5 font-mono text-2xl font-medium tabular-nums text-brand">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {t('work.platform', 'Plataforma')}
              </p>
              <p className="mt-1 text-sm text-foreground">{platform}</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {t('work.stack', 'Stack')}
              </p>
              <p className="mt-1 font-mono text-xs text-foreground/85">
                {project.technologies.join(' · ')}
              </p>
            </div>
          </div>
        </section>

        {/* Architecture & Capabilities — open 2-col hairline layout */}
        {features.length > 0 && (
          <section>
            <h2 className="mb-8 text-2xl font-medium tracking-tight">
              {t('work.features', 'Arquitectura y capacidades')}
            </h2>
            <div className="grid grid-cols-1 gap-x-10 gap-y-6 border-t border-border pt-6 md:grid-cols-2">
              {features.map((item, index) => (
                <div
                  key={index}
                  className="border-b border-border pb-6"
                >
                  <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-brand">
                    {item.tech}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Screenshot Gallery */}
        {images.length > 0 && (
          <section>
            <h2 className="mb-6 text-2xl font-medium tracking-tight">
              {t('work.gallery', 'Capturas del sistema')}
            </h2>
            <div className="space-y-8">
              {images.map((image, index) => (
                <WorkImage
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  caption={image.caption}
                  zoomLabel={`${t('work.zoomHint', 'Ampliar captura')}: ${image.caption || image.alt}`}
                  onZoom={() => setLightboxIndex(index)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Next Project */}
        {nextProject && (
          <section className="border-t border-border pt-10">
            <Link
              href={`/works/${nextProject.id}`}
              className="group flex flex-wrap items-center justify-between gap-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-brand">
                  {t('work.nextProject', 'Siguiente proyecto')}
                </p>
                <h3 className="mt-1 text-xl font-medium tracking-tight text-foreground transition-colors group-hover:text-brand">
                  {pick(nextProject.title)}
                </h3>
              </div>
              <ArrowRight
                className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand"
                aria-hidden="true"
              />
            </Link>
          </section>
        )}
      </article>

      <ImageLightbox
        images={images}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
        labels={{
          close: t('work.closeLightbox', 'Cerrar vista ampliada'),
          prev: t('work.prevImage', 'Imagen anterior'),
          next: t('work.nextImage', 'Siguiente imagen')
        }}
      />
    </Layout>
  )
}
