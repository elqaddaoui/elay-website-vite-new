import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLang } from '../lib/LanguageContext'
import { scrollToSection } from '../lib/Lenis'

const links = [
  { id: 'services', key: 'services' },
  { id: 'work', key: 'work' },
  { id: 'process', key: 'process' },
  { id: 'studio', key: 'studio' },
  { id: 'partners', key: 'partners' },
  { id: 'build', key: 'contact' },
] as const

export default function Navbar() {
  const { t, lang, setLang } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    scrollToSection(id)
  }

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 inset-x-0 z-[200] px-5 sm:px-8 pt-4"
      >
        <nav
          className={`mx-auto flex items-center justify-between rounded-full px-5 sm:px-6 h-14 transition-all duration-500 ${
            scrolled ? 'glass-strong shadow-2xl shadow-black/40' : 'bg-transparent'
          }`}
        >
          {/* Logo mark */}
          <button
            onClick={() => go('hero')}
            className="flex items-center gap-2.5 group"
            aria-label="Elay Digital — accueil"
          >
            <span className="font-display text-xl font-extrabold tracking-tightest gradient-brand-text">
              elay
            </span>
            <span className="hidden sm:inline text-[10px] uppercase tracking-[0.3em] text-ink-muted font-display mt-0.5">
              digital
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="relative px-4 py-2 text-sm font-medium text-ink-soft hover:text-ink transition-colors group"
              >
                {t.nav[l.key]}
                <span className="absolute left-4 right-4 -bottom-0.5 h-px gradient-brand scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </button>
            ))}
          </div>

          {/* Right cluster */}
          <div className="flex items-center gap-3">
            <LangSwitcher lang={lang} setLang={setLang} />
            <button
              onClick={() => setOpen((o) => !o)}
              className="lg:hidden flex flex-col gap-1.5 p-2"
              aria-label="Menu"
              aria-expanded={open}
            >
              <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 4 : 0 }} className="block w-5 h-px bg-ink" />
              <motion.span animate={{ opacity: open ? 0 : 1 }} className="block w-5 h-px bg-ink" />
              <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -4 : 0 }} className="block w-5 h-px bg-ink" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[190] lg:hidden"
          >
            <div className="absolute inset-0 bg-void/80 backdrop-blur-xl" onClick={() => setOpen(false)} />
            <motion.nav
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ delay: 0.05 }}
              className="absolute top-20 inset-x-5 glass-strong rounded-3xl p-6"
            >
              {links.map((l, i) => (
                <motion.button
                  key={l.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  onClick={() => go(l.id)}
                  className="block w-full text-left py-4 text-2xl font-display font-semibold text-ink border-b border-white/5 last:border-0"
                >
                  {t.nav[l.key]}
                </motion.button>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/* Minimal icon-based language selector — FR / Darija */
function LangSwitcher({ lang, setLang }: { lang: 'fr' | 'darija'; setLang: (l: 'fr' | 'darija') => void }) {
  return (
    <div className="flex items-center gap-1 p-1 rounded-full hairline bg-white/[0.03]">
      <LangPill active={lang === 'fr'} onClick={() => setLang('fr')} label="FR" />
      <LangPill active={lang === 'darija'} onClick={() => setLang('darija')} label="ع" arabic />
    </div>
  )
}

function LangPill({
  active,
  onClick,
  label,
  arabic = false,
}: {
  active: boolean
  onClick: () => void
  label: string
  arabic?: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={`relative px-2.5 h-7 min-w-7 grid place-items-center text-[11px] font-semibold rounded-full transition-colors ${
        arabic ? 'font-display' : 'font-display'
      } ${active ? 'text-void' : 'text-ink-soft hover:text-ink'}`}
      aria-pressed={active}
    >
      {active && (
        <motion.span
          layoutId="lang-pill"
          className="absolute inset-0 rounded-full gradient-brand"
          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
        />
      )}
      <span className="relative z-10">{label}</span>
    </button>
  )
}
