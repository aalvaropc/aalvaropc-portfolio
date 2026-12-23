import NextLink from 'next/link'
import { ChevronRight } from 'lucide-react'
import { useI18n } from '../lib/i18nContext'

export const Title = ({ children }) => {
  const { t } = useI18n()
  return (
    <div className="mb-6">
      <div className="mb-3 flex items-center gap-1.5 text-sm text-muted-foreground">
        <NextLink
          href="/posts"
          className="transition-colors hover:text-brand"
        >
          {t('nav.posts', 'Publicaciones')}
        </NextLink>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
      </div>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {children}
      </h1>
    </div>
  )
}

export const PostImage = ({ src, alt, caption }) => (
  <figure className="overflow-hidden rounded-lg border border-border bg-card">
    <div className="p-2 sm:p-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full rounded-md object-cover"
      />
    </div>
    {caption && (
      <figcaption className="border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
        {caption}
      </figcaption>
    )}
  </figure>
)

export const Meta = ({ children }) => (
  <span className="mr-2 inline-flex items-center rounded border border-brand-border bg-brand-soft px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wide text-brand">
    {children}
  </span>
)
