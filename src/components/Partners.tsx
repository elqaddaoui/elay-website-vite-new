import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useLang } from '../lib/LanguageContext'
import { Reveal } from './Reveal'

const ease = [0.22, 1, 0.36, 1] as const

export default function Partners() {
  const { t } = useLang()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yA = useTransform(scrollYProgress, [0, 1], [60, -60])
  const yB = useTransform(scrollYProgress, [0, 1], [-40, 40])

  return (
    <section id="partners" ref={ref} className="relative py-28 sm:py-40 bg-velvet overflow-hidden">
      <div className="orb w-[45vw] h-[45vw] bg-blue/15 top-[10%] -right-[15%]" />
      <div className="orb w-[40vw] h-[40vw] bg-orange/12 bottom-[15%] -left-[12%]" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col items-center text-center mb-16 sm:mb-24">
            <p className="text-xs uppercase tracking-[0.4em] text-ink-muted font-display mb-5">
              {t.partners.eyebrow}
            </p>
            <h2 className="font-display font-bold tracking-tightest leading-tight max-w-3xl text-balance"
                style={{ fontSize: 'var(--text-fluid-section)' }}>
              {t.partners.title}
            </h2>
            <p className="mt-5 text-ink-soft max-w-xl text-balance">{t.partners.subtitle}</p>
          </div>
        </Reveal>

        {/* Two prestigious partner showcases — not a logo wall */}
        <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
          <PartnerCard
            name={t.partners.geocycle.name}
            sector={t.partners.geocycle.sector}
            note={t.partners.geocycle.note}
            y={yA}
            colors={['#1c69ff', '#00c3ff']}
            glyph="geo"
            delay={0}
          />
          <PartnerCard
            name={t.partners.inwi.name}
            sector={t.partners.inwi.sector}
            note={t.partners.inwi.note}
            y={yB}
            colors={['#8f26e1', '#ff2a85']}
            glyph="inwi"
            delay={0.12}
          />
        </div>

        {/* Trust strip */}
        <Reveal delay={0.2}>
          <div className="mt-14 flex items-center justify-center gap-3 text-ink-muted">
            <span className="w-8 h-px bg-ink-muted/40" />
            <span className="text-xs uppercase tracking-[0.4em] font-display">{t.partners.trust}</span>
            <span className="w-8 h-px bg-ink-muted/40" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function PartnerCard({
  name,
  sector,
  note,
  y,
  colors,
  glyph,
  delay,
}: {
  name: string
  sector: string
  note: string
  y: any
  colors: string[]
  glyph: 'geo' | 'inwi'
  delay: number
}) {
  return (
    <Reveal delay={delay} y={40}>
      <motion.div
        style={{ y }}
        className="group relative h-[420px] sm:h-[460px] rounded-[2rem] overflow-hidden hairline glass"
      >
        {/* Animated gradient wash */}
        <div
          className="absolute inset-0 opacity-60 group-hover:opacity-90 transition-opacity duration-700"
          style={{
            background: `radial-gradient(circle at 30% 20%, ${colors[0]}33, transparent 55%), radial-gradient(circle at 80% 80%, ${colors[1]}33, transparent 55%)`,
          }}
        />

        {/* Big wordmark glyph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease, delay }}
          className="absolute inset-0 grid place-items-center"
        >
          <PartnerGlyph glyph={glyph} colors={colors} />
        </motion.div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-9">
          <div className="absolute inset-0 bg-gradient-to-t from-void/85 via-void/20 to-transparent" />
          <div className="relative z-10">
            <p className="text-xs uppercase tracking-[0.35em] font-display mb-2" style={{ color: colors[0] }}>
              {sector}
            </p>
            <h3 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tightest text-ink mb-2">
              {name}
            </h3>
            <p className="text-ink-soft text-sm sm:text-base max-w-xs leading-relaxed">{note}</p>
          </div>
        </div>
      </motion.div>
    </Reveal>
  )
}

/* Stylized partner glyphs (custom, not real logos) */
function PartnerGlyph({ glyph, colors }: { glyph: 'geo' | 'inwi'; colors: string[] }) {
  if (glyph === 'geo') {
    return (
      <svg viewBox="0 0 200 200" className="w-44 h-44 opacity-90" aria-hidden="true">
        <defs>
          <linearGradient id="pg-geo" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={colors[0]} />
            <stop offset="100%" stopColor={colors[1]} />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#pg-geo)" strokeWidth="2.5" strokeLinecap="round">
          {/* Geo/cycle abstract mark — concentric orbit + leaf */}
          <circle cx="100" cy="100" r="58" opacity="0.4" />
          <circle cx="100" cy="100" r="40" opacity="0.7" />
          <path d="M100 60 C 120 80, 120 120, 100 140 C 80 120, 80 80, 100 60 Z" fill="url(#pg-geo)" opacity="0.25" />
          <circle cx="100" cy="100" r="6" fill="url(#pg-geo)" />
          <path d="M100 42 V 30 M100 170 V 158 M42 100 H 30 M170 100 H 158" opacity="0.5" />
        </g>
      </svg>
    )
  }
  // inwi — abstract connection/telecom mark
  return (
    <svg viewBox="0 0 200 200" className="w-44 h-44 opacity-90" aria-hidden="true">
      <defs>
        <linearGradient id="pg-inwi" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={colors[0]} />
          <stop offset="100%" stopColor={colors[1]} />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#pg-inwi)" strokeWidth="2.5" strokeLinecap="round">
        {/* Signal/connection waves */}
        <path d="M50 120 Q 100 60 150 120" opacity="0.9" />
        <path d="M40 140 Q 100 70 160 140" opacity="0.6" />
        <path d="M30 158 Q 100 80 170 158" opacity="0.35" />
        <circle cx="100" cy="100" r="7" fill="url(#pg-inwi)" />
        <circle cx="60" cy="100" r="4" fill="url(#pg-inwi)" opacity="0.6" />
        <circle cx="140" cy="100" r="4" fill="url(#pg-inwi)" opacity="0.6" />
        <path d="M100 100 H 64 M100 100 H 136" opacity="0.4" />
      </g>
    </svg>
  )
}
