import NextLink from 'next/link'
import { ChevronRight, Maximize2 } from 'lucide-react'
import { useI18n } from '../lib/i18nContext'

export const Title = ({ children }) => {
  const { t } = useI18n()
  return (
    <div className="mb-6">
      <div className="mb-3 flex items-center gap-1.5 text-sm text-muted-foreground">
        <NextLink
          href="/works"
          className="transition-colors hover:text-brand"
        >
          {t('nav.projects', 'Proyectos')}
        </NextLink>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
      </div>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {children}
      </h1>
    </div>
  )
}

export const WorkImage = ({ src, alt, caption, onZoom, zoomLabel }) => {
  const imageEl = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="w-full rounded-md object-cover transition-transform duration-300 group-hover:scale-[1.01]"
    />
  )

  return (
    <figure className="overflow-hidden rounded-sm border border-border bg-card">
      {onZoom ? (
        <button
          type="button"
          onClick={onZoom}
          aria-label={zoomLabel || caption || alt}
          className="group relative block w-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          {imageEl}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border bg-background/90 text-foreground opacity-0 transition-opacity group-hover:opacity-100"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </button>
      ) : (
        <div>{imageEl}</div>
      )}
      {caption && (
        <figcaption className="border-t border-border px-4 py-2.5 text-xs leading-relaxed text-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

export const Meta = ({ children }) => (
  <span className="mr-2 inline-flex items-center rounded border border-brand-border bg-brand-soft px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wide text-brand">
    {children}
  </span>
)
