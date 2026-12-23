import NextLink from 'next/link'
import { useI18n } from '../lib/i18nContext'

const NotFound = () => {
  const { t } = useI18n()

  return (
    <div className="py-20 text-center">
      <p className="mb-3 font-mono text-xs uppercase tracking-widest text-brand">
        {t('notFound.code', 'Error 404')}
      </p>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {t('notFound.title', 'Página no encontrada')}
      </h1>
      <p className="mt-3 text-muted-foreground">
        {t(
          'notFound.description',
          'La página que buscas no existe o fue movida.'
        )}
      </p>
      <div className="mt-8">
        <NextLink
          href="/"
          className="inline-flex items-center gap-1.5 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          {t('notFound.cta', 'Volver al inicio')}
        </NextLink>
      </div>
    </div>
  )
}

export default NotFound
