import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useMotionValue, animate as fmAnimate } from 'framer-motion'
import { useLang } from '../lib/LanguageContext'
import { Reveal } from './Reveal'

const ease = [0.22, 1, 0.36, 1] as const

const orbColors = ['#ff8f1c', '#ff2a85', '#8f26e1', '#00c3ff']

export default function Experience() {
  const { t } = useLang()

  return (
    <section id="studio" className="relative py-28 sm:py-40 bg-cinematic overflow-hidden">
      <div className="orb w-[50vw] h-[50vw] bg-purple/15 top-[15%] -left-[20%]" />
      <div className="orb w-[35vw] h-[35vw] bg-cyan/15 bottom-[10%] -right-[15%]" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col items-center text-center mb-16 sm:mb-24">
            <p className="text-xs uppercase tracking-[0.4em] text-ink-muted font-display mb-5">
              {t.experience.eyebrow}
            </p>
            <h2 className="font-display font-bold tracking-tightest leading-tight max-w-3xl text-balance"
                style={{ fontSize: 'var(--text-fluid-section)' }}>
              {t.experience.title}
            </h2>
            <p className="mt-5 text-ink-soft max-w-xl text-balance">{t.experience.subtitle}</p>
          </div>
        </Reveal>

        {/* Animated metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-3xl overflow-hidden hairline">
          {t.experience.metrics.map((m, i) => (
            <Metric key={i} value={m.value} label={m.label} color={orbColors[i % orbColors.length]} index={i} />
          ))}
        </div>

        {/* Capabilities marquee */}
        <Reveal delay={0.15}>
          <div className="mt-16 sm:mt-20">
            <div className="relative overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="flex gap-4 animate-marquee whitespace-nowrap">
                {[...t.experience.capabilities, ...t.experience.capabilities].map((c, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass text-lg sm:text-xl font-display text-ink-soft"
                  >
                    <span className="w-1.5 h-1.5 rounded-full gradient-brand" />
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Metric({
  value,
  label,
  color,
  index,
}: {
  value: string
  label: string
  color: string
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })

  // Extract numeric portion for counting animation
  const numeric = parseInt(value.replace(/[^0-9]/g, ''), 10) || 0
  const suffix = value.replace(/[0-9]/g, '')
  const count = useMotionValue(0)
  const [display, setDisplay] = useState('0')

  useEffect(() => {
    if (!inView) return
    const controls = fmAnimate(count, numeric, {
      duration: 1.8,
      ease,
      onUpdate: (v) => setDisplay(Math.round(v).toString()),
    })
    return () => controls.stop()
  }, [inView, count, numeric])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease }}
      className="relative bg-velvet p-8 sm:p-10 text-center group"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 100%, ${color}22, transparent 65%)` }}
      />
      <div className="relative z-10">
        <div
          className="font-display font-extrabold tracking-tightest leading-none text-balance"
          style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', color }}
        >
          {display}
          <span className="text-ink-muted/50">{suffix}</span>
        </div>
        <p className="mt-3 text-sm sm:text-base text-ink-soft font-display">{label}</p>
      </div>
    </motion.div>
  )
}
