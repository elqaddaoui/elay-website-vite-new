import { useLang } from '../lib/LanguageContext'
import { scrollToSection } from '../lib/Lenis'

export default function Footer() {
  const { t } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-velvet border-t border-white/5 overflow-hidden">
      <div className="orb w-[50vw] h-[30vw] bg-purple/15 -top-[20%] left-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        {/* Big wordmark */}
        <div className="flex flex-col items-center text-center mb-12">
          <button onClick={() => scrollToSection('hero')} data-cursor="hover" aria-label="Elay Digital">
            <span
              className="font-display font-extrabold tracking-tightest gradient-brand-text"
              style={{ fontSize: 'clamp(3rem, 12vw, 9rem)', lineHeight: 1 }}
            >
              elay
            </span>
          </button>
          <p className="mt-4 text-sm text-ink-soft max-w-xs text-balance">{t.footer.tagline}</p>
        </div>

        {/* Quick links */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mb-12">
          {[
            { id: 'services', label: t.nav.services },
            { id: 'work', label: t.nav.work },
            { id: 'process', label: t.nav.process },
            { id: 'studio', label: t.nav.studio },
            { id: 'partners', label: t.nav.partners },
            { id: 'build', label: t.nav.contact },
          ].map((l) => (
            <button
              key={l.id}
              onClick={() => scrollToSection(l.id)}
              data-cursor="hover"
              className="text-sm text-ink-soft hover:text-ink transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 right-0 h-px gradient-brand scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </button>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-xs text-ink-muted font-display">
            © {year} Elay Digital. {t.footer.rights}
          </p>
          <p className="text-xs text-ink-muted font-display flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full gradient-brand" />
            {t.footer.madeWith}
          </p>
        </div>
      </div>
    </footer>
  )
}
