import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { dictionaries, defaultLang, type Dict, type Lang } from './i18n'

interface LanguageCtx {
  lang: Lang
  t: Dict
  setLang: (l: Lang) => void
  toggle: () => void
}

const Ctx = createContext<LanguageCtx | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('elay-lang') as Lang | null
      return saved && saved in dictionaries ? saved : defaultLang
    } catch {
      return defaultLang
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('elay-lang', lang)
    } catch {}
    // Set document direction & lang for accessibility
    document.documentElement.lang = lang === 'darija' ? 'ar' : 'fr'
    document.documentElement.dir = lang === 'darija' ? 'rtl' : 'ltr'
  }, [lang])

  const value = useMemo<LanguageCtx>(
    () => ({
      lang,
      t: dictionaries[lang],
      setLang: setLangState,
      toggle: () => setLangState((p) => (p === 'fr' ? 'darija' : 'fr')),
    }),
    [lang]
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useLang() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useLang must be used within LanguageProvider')
  return ctx
}
