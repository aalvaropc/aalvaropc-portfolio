import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback
} from 'react'
import { uiCopy } from '../data/site'
import { profile } from '../data/profile'
import { getLocalizedWorks } from '../data/projects'
import { getLocalizedPosts } from '../data/posts'

const SUPPORTED_LOCALES = ['es', 'en']
const DEFAULT_LOCALE = 'es'
const STORAGE_KEY = 'preferred-locale'

const I18nContext = createContext()

function resolveKey(obj, key) {
  return key.split('.').reduce((acc, part) => acc?.[part], obj)
}

const I18nProviderComponent = ({ children }) => {
  // Always start in DEFAULT_LOCALE so SSR markup matches initial client render.
  const [locale, setLocale] = useState(DEFAULT_LOCALE)

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved && SUPPORTED_LOCALES.includes(saved)) {
        setLocale(saved)
        return
      }
      const browserLang = navigator.language?.split('-')[0]
      if (browserLang && SUPPORTED_LOCALES.includes(browserLang)) {
        setLocale(browserLang)
      }
    } catch {
      // Ignore storage access errors in restricted browsers.
    }
  }, [])

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale
    }
  }, [locale])

  const changeLocale = useCallback(newLocale => {
    if (!SUPPORTED_LOCALES.includes(newLocale)) return
    setLocale(newLocale)
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, newLocale)
      } catch {
        // Ignore storage errors.
      }
    }
  }, [])

  const copy = useMemo(() => uiCopy[locale] || uiCopy[DEFAULT_LOCALE], [locale])

  const t = useCallback(
    (key, defaultValue = '') => {
      const value = resolveKey(copy, key)
      return value !== undefined && value !== null ? value : defaultValue
    },
    [copy]
  )

  const tInterpolate = useCallback(
    (key, variables = {}, defaultValue = '') => {
      let text = String(t(key, defaultValue))
      Object.entries(variables).forEach(([variable, value]) => {
        text = text.replaceAll(`{${variable}}`, value)
        text = text.replaceAll(`{{${variable}}}`, value)
      })
      return text
    },
    [t]
  )

  const pick = useCallback(
    value => {
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        if (locale in value) return value[locale]
        if (DEFAULT_LOCALE in value) return value[DEFAULT_LOCALE]
      }
      return value ?? ''
    },
    [locale]
  )

  const getWorks = useCallback(() => getLocalizedWorks(locale), [locale])
  const getPosts = useCallback(() => getLocalizedPosts(locale), [locale])
  const getProfile = useCallback(() => profile, [])

  const contextValue = useMemo(
    () => ({
      locale,
      changeLocale,
      supportedLocales: SUPPORTED_LOCALES,
      isLoading: false,
      error: null,
      t,
      tInterpolate,
      pick,
      getWorks,
      getPosts,
      getProfile
    }),
    [locale, changeLocale, t, tInterpolate, pick, getWorks, getPosts, getProfile]
  )

  return (
    <I18nContext.Provider value={contextValue}>{children}</I18nContext.Provider>
  )
}

I18nProviderComponent.displayName = 'I18nProvider'

export const I18nProvider = React.memo(I18nProviderComponent)

export const useI18n = () => {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider')
  }
  return context
}

export default I18nContext
