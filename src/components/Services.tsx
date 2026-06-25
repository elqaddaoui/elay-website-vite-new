import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLang } from '../lib/LanguageContext'
import { serviceOrder } from '../lib/data'
import ServiceIcon from './ServiceIcon'
import { Reveal } from './Reveal'

const ease = [0.22, 1, 0.36, 1] as const

const colorMap: Record<string, { hex: string; glow: string }> = {
  orange: { hex: '#ff8f1c', glow: 'rgba(255,143,28,0.5)' },
  pink: { hex: '#ff2a85', glow: 'rgba(255,42,133,0.5)' },
  purple: { hex: '#8f26e1', glow: 'rgba(142,38,225,0.5)' },
  blue: { hex: '#1c69ff', glow: 'rgba(28,105,255,0.5)' },
  cyan: { hex: '#00c3ff', glow: 'rgba(0,195,255,0.5)' },
}

export default function Services() {
  const { t } = useLang()
  const [active, setActive] = useState<string | null>(null)
  const activeIdx = serviceOrder.findIndex((s) => s.key === active)

  return (
    <section id="services" className="relative py-28 sm:py-40 bg-velvet overflow-hidden">
      {/* Ambient */}
      <div className="orb w-[50vw] h-[50vw] bg-purple/20 top-[10%] -right-[15%]" />
      <div className="orb w-[40vw] h-[40vw] bg-pink/15 bottom-[5%] -left-[10%]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col items-center text-center mb-16 sm:mb-24">
            <p className="text-xs uppercase tracking-[0.4em] text-ink-muted font-display mb-5">
              {t.services.eyebrow}
            </p>
            <h2 className="font-display font-bold tracking-tightest leading-tight max-w-3xl text-balance"
                style={{ fontSize: 'var(--text-fluid-section)' }}>
              {t.services.title}
            </h2>
            <p className="mt-5 text-ink-soft max-w-xl text-balance">{t.services.subtitle}</p>
          </div>
        </Reveal>

        {/* Service explorer — grid of interactive nodes */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {serviceOrder.map((svc, i) => {
            const item = t.services.items[svc.key]
            const c = colorMap[svc.color]
            return (
              <Reveal key={svc.key} delay={i * 0.05}>
                <button
                  onClick={() => setActive(svc.key)}
                  data-cursor="view"
                  data-cursor-label={t.services.learnMore}
                  className="group relative w-full aspect-square sm:aspect-[1.1/1] rounded-3xl glass overflow-hidden text-left p-5 sm:p-6 flex flex-col justify-between"
                  style={{ ['--svc' as any]: c.hex }}
                >
                  {/* Hover glow wash */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `radial-gradient(circle at 50% 100%, ${c.glow}, transparent 70%)` }}
                  />
                  {/* Animated border on hover */}
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                       style={{ boxShadow: `inset 0 0 0 1px ${c.hex}55` }} />

                  <div className="relative z-10 flex items-start justify-between">
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                      className="grid place-items-center rounded-2xl w-12 h-12 sm:w-14 sm:h-14"
                      style={{ color: c.hex, boxShadow: `0 0 24px -8px ${c.glow}` }}
                    >
                      <ServiceIcon name={svc.icon} className="w-7 h-7 sm:w-8 sm:h-8" strokeWidth={1.6} />
                    </motion.div>
                    <span className="text-[10px] font-display text-ink-muted/60 tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-display font-semibold text-base sm:text-lg text-ink leading-tight">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-ink-soft/80 leading-snug line-clamp-2">
                      {item.tagline}
                    </p>
                  </div>

                  {/* corner arrow */}
                  <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-400">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={c.hex} strokeWidth="2" strokeLinecap="round">
                      <path d="M7 17L17 7M17 7H8M17 7v9" />
                    </svg>
                  </div>
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>

      {/* Immersive reveal panel */}
      <AnimatePresence>
        {active && (
          <ServicePanel
            svcKey={active}
            onClose={() => setActive(null)}
            onNav={(dir) => {
              const next = (activeIdx + dir + serviceOrder.length) % serviceOrder.length
              setActive(serviceOrder[next].key)
            }}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

function ServicePanel({
  svcKey,
  onClose,
  onNav,
}: {
  svcKey: string
  onClose: () => void
  onNav: (dir: number) => void
}) {
  const { t } = useLang()
  const svc = serviceOrder.find((s) => s.key === svcKey)!
  const item = t.services.items[svcKey]
  const c = colorMap[svc.color]

  // Lock scroll + esc to close
  useEffect(() => {
    const lenis = (window as any).__lenis
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      lenis?.start()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="absolute inset-0 bg-void/70 backdrop-blur-2xl"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      <motion.div
        key={svcKey}
        initial={{ scale: 0.94, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.96, y: 20, opacity: 0 }}
        transition={{ duration: 0.5, ease }}
        className="relative z-10 w-full max-w-4xl glass-strong rounded-[2rem] overflow-hidden"
      >
        {/* Top art wash */}
        <div className="relative h-40 sm:h-52 overflow-hidden">
          <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 30% 50%, ${c.glow}, transparent 60%), radial-gradient(circle at 80% 30%, ${colorMap[svc.color === 'orange' ? 'pink' : 'orange'].glow}, transparent 55%)` }} />
          <div className="absolute inset-0 grain opacity-30" />
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.6, ease }}
            className="absolute left-6 sm:left-10 -bottom-8 grid place-items-center rounded-3xl w-20 h-20 sm:w-24 sm:h-24 glass-strong"
            style={{ color: c.hex, boxShadow: `0 0 40px -10px ${c.glow}` }}
          >
            <ServiceIcon name={svc.icon} className="w-10 h-10 sm:w-12 sm:h-12" strokeWidth={1.5} />
          </motion.div>

          {/* Close */}
          <button
            onClick={onClose}
            data-cursor="hover"
            className="absolute top-5 right-5 grid place-items-center w-10 h-10 rounded-full glass hover:bg-white/10 transition-colors"
            aria-label={t.services.close}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="px-6 sm:px-10 pt-12 sm:pt-14 pb-8 sm:pb-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-xs uppercase tracking-[0.3em] font-display" style={{ color: c.hex }}
          >
            {item.tagline}
          </motion.p>
          <motion.h3
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className="mt-3 font-display font-bold text-3xl sm:text-4xl tracking-tightest text-ink"
          >
            {item.name}
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="mt-4 text-ink-soft text-base sm:text-lg leading-relaxed max-w-2xl"
          >
            {item.detail}
          </motion.p>

          {/* Deliverables */}
          <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className="mt-8"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-ink-muted font-display mb-4">
              {t.services.deliverables}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {item.deliverables.map((d) => (
                <span key={d} className="px-4 py-2 rounded-full text-sm hairline bg-white/[0.03] text-ink-soft">
                  {d}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Nav footer */}
        <div className="px-6 sm:px-10 pb-6 sm:pb-8 flex items-center justify-between border-t border-white/5 pt-5">
          <button onClick={() => onNav(-1)} data-cursor="hover"
            className="flex items-center gap-2 text-sm text-ink-soft hover:text-ink transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 18l-6-6 6-6" /></svg>
            {t.portfolio.prev}
          </button>
          <span className="text-xs font-display text-ink-muted tabular-nums">
            {String(serviceOrder.findIndex((s) => s.key === svcKey) + 1).padStart(2, '0')} / {String(serviceOrder.length).padStart(2, '0')}
          </span>
          <button onClick={() => onNav(1)} data-cursor="hover"
            className="flex items-center gap-2 text-sm text-ink-soft hover:text-ink transition-colors">
            {t.portfolio.next}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
