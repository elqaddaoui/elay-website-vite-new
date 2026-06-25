import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useLang } from '../lib/LanguageContext'
import { Reveal } from './Reveal'

const ease = [0.22, 1, 0.36, 1] as const

const stepKeys = ['discovery', 'strategy', 'design', 'build', 'launch', 'growth'] as const

// Number labels for each step (Arabic numerals + a glyph)
const stepNumbers = ['01', '02', '03', '04', '05', '06']

const stepColors = ['#ff8f1c', '#ff2a85', '#8f26e1', '#1c69ff', '#00c3ff', '#00f2fe']

export default function Strategy() {
  const { t } = useLang()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })

  // Progress line grows as you scroll
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  // Dot travels along the line
  const dotTop = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="process" ref={ref} className="relative py-28 sm:py-40 bg-velvet overflow-hidden">
      <div className="orb w-[40vw] h-[40vw] bg-purple/20 top-[20%] right-[10%]" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col items-center text-center mb-20 sm:mb-28">
            <p className="text-xs uppercase tracking-[0.4em] text-ink-muted font-display mb-5">
              {t.strategy.eyebrow}
            </p>
            <h2 className="font-display font-bold tracking-tightest leading-tight max-w-3xl text-balance"
                style={{ fontSize: 'var(--text-fluid-section)' }}>
              {t.strategy.title}
            </h2>
            <p className="mt-5 text-ink-soft max-w-xl text-balance">{t.strategy.subtitle}</p>
          </div>
        </Reveal>

        {/* Storytelling vertical path */}
        <div className="relative pl-10 sm:pl-0">
          {/* Center line track (desktop) / left line (mobile) */}
          <div className="absolute left-[14px] sm:left-1/2 top-0 bottom-0 w-px sm:-translate-x-1/2 bg-white/10" />

          {/* Animated progress line */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[14px] sm:left-1/2 top-0 w-px sm:-translate-x-1/2 gradient-brand origin-top"
          />

          {/* Traveling dot */}
          <motion.div
            style={{ top: dotTop }}
            className="absolute left-[14px] sm:left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <div className="w-3 h-3 rounded-full gradient-brand glow-pink" />
          </motion.div>

          <div className="space-y-16 sm:space-y-24">
            {stepKeys.map((key, i) => (
              <Step
                key={key}
                index={i}
                title={t.strategy.steps[key].title}
                desc={t.strategy.steps[key].desc}
                color={stepColors[i]}
                flip={i % 2 === 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Step({
  index,
  title,
  desc,
  color,
  flip,
}: {
  index: number
  title: string
  desc: string
  color: string
  flip: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'start 0.45'],
  })
  const x = useTransform(scrollYProgress, [0, 1], [flip ? 40 : -40, 0])
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1])
  const nodeScale = useTransform(scrollYProgress, [0, 1], [0.6, 1])

  return (
    <motion.div
      ref={ref}
      style={{ opacity }}
      className={`relative sm:grid sm:grid-cols-2 sm:gap-16 ${flip ? 'sm:[direction:rtl]' : ''}`}
    >
      {/* Node on the line */}
      <motion.div
        style={{ scale: nodeScale }}
        className="absolute left-[14px] sm:left-1/2 -translate-x-1/2 -translate-y-1/2 top-6 sm:top-1/2 z-20"
      >
        <div
          className="grid place-items-center w-8 h-8 rounded-full glass-strong"
          style={{ boxShadow: `0 0 24px -6px ${color}aa` }}
        >
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
        </div>
      </motion.div>

      {/* Content card — alternating sides on desktop */}
      <motion.div style={{ x }} className={`sm:[direction:ltr] ${flip ? 'sm:col-start-2' : 'sm:col-start-1'}`}>
        <div className="pl-12 sm:pl-0">
          <div className="flex items-baseline gap-4 mb-3">
            <span
              className="font-display font-extrabold text-4xl sm:text-5xl tabular-nums leading-none"
              style={{ color: `${color}55` }}
            >
              {stepNumbers[index]}
            </span>
            <span className="h-px flex-1 max-w-[60px]" style={{ background: `${color}66` }} />
          </div>
          <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tightest text-ink mb-2">
            {title}
          </h3>
          <p className="text-ink-soft leading-relaxed max-w-md">{desc}</p>
        </div>
      </motion.div>
    </motion.div>
  )
}
