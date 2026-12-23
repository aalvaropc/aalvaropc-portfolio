import { useI18n } from '../lib/i18nContext'
import { cn } from '@/lib/utils'

// Minimalist typographic ES / EN switcher — no boxes or filled pills.
export default function LanguageToggle({ className }) {
  const { locale, changeLocale, supportedLocales, t } = useI18n()

  const langs = [
    { code: 'es', label: 'ES' },
    { code: 'en', label: 'EN' }
  ].filter(l => supportedLocales?.includes(l.code))

  if (langs.length === 0) return null

  return (
    <div
      className={cn('inline-flex items-center gap-1.5 text-xs', className)}
      role="group"
      aria-label={t('languages.selector', 'Cambiar idioma')}
    >
      {langs.map((lang, index) => {
        const active = locale === lang.code
        return (
          <span key={lang.code} className="inline-flex items-center gap-1.5">
            {index > 0 && (
              <span
                aria-hidden="true"
                className="font-mono text-muted-foreground/40"
              >
                /
              </span>
            )}
            <button
              type="button"
              onClick={() => changeLocale(lang.code)}
              aria-pressed={active}
              className={cn(
                'border-b pb-0.5 font-mono tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm',
                active
                  ? 'border-brand font-medium text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              )}
            >
              {lang.label}
            </button>
          </span>
        )
      })}
    </div>
  )
}
