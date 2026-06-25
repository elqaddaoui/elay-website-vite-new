import { useRef, useMemo, useEffect } from 'react'
import { motion, animate, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion'
import { useLang } from '../lib/LanguageContext'
import { scrollToSection } from '../lib/Lenis'
import { serviceOrder } from '../lib/data'
import ServiceIcon from './ServiceIcon'

const ease = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const { t } = useLang()
  const ref = useRef<HTMLDivElement>(null)

  // Parallax based on scroll
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yLogo = useTransform(scrollYProgress, [0, 1], [0, -120])
  const yText = useTransform(scrollYProgress, [0, 1], [0, -60])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.92])

  // Mouse parallax
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })

  const onMouse = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    mx.set(px * 30)
    my.set(py * 30)
  }

  return (
    <section
      id="hero"
      ref={ref}
      onMouseMove={onMouse}
      className="relative min-h-[100svh] flex flex-col items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* Ambient orbs */}
      <motion.div style={{ y: useTransform(sy, (v) => v * 3) }} className="orb w-[40vw] h-[40vw] bg-purple/30 -top-[10%] -left-[5%]" />
      <motion.div style={{ y: useTransform(sy, (v) => v * -4) }} className="orb w-[35vw] h-[35vw] bg-pink/25 top-[20%] -right-[8%]" />
      <motion.div style={{ y: useTransform(sy, (v) => v * 2) }} className="orb w-[45vw] h-[45vw] bg-cyan/20 bottom-[-15%] left-[20%]" />

      {/* Orbital ecosystem + logo */}
      <motion.div
        style={{ y: yLogo, scale, opacity }}
        className="relative z-10 flex flex-col items-center"
      >
        <OrbitalEcosystem mouseX={sx} mouseY={sy} />

        <motion.div
          style={{ x: useTransform(sx, (v) => v * 0.4), y: useTransform(sy, (v) => v * 0.4) }}
          className="relative z-20 -mt-4"
        >
          <img
            src="/static/elay-logo-clean.png"
            alt="Elay Digital"
            width={460}
            height={188}
            className="w-[280px] sm:w-[380px] md:w-[460px] h-auto drop-shadow-[0_0_50px_rgba(255,42,133,0.35)] select-none"
            draggable={false}
            fetchPriority="high"
          />
        </motion.div>
      </motion.div>

      {/* Headline */}
      <motion.div
        style={{ y: yText, opacity }}
        className="relative z-30 mt-12 sm:mt-16 text-center px-6 max-w-4xl"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease }}
          className="text-xs sm:text-sm uppercase tracking-[0.4em] text-ink-muted font-display mb-5"
        >
          {t.hero.eyebrow}
        </motion.p>

        <h1 className="font-display font-extrabold tracking-tightest leading-[0.95] text-balance"
            style={{ fontSize: 'var(--text-fluid-hero)' }}>
          <RevealLine delay={0.7}>{t.hero.titleLine1}</RevealLine>
          <RevealLine delay={0.82}>
            <span className="gradient-brand-text italic font-serif font-normal">{t.hero.titleLine2}</span>
          </RevealLine>
          <RevealLine delay={0.94}>{t.hero.titleLine3}</RevealLine>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.8, ease }}
          className="mt-7 text-base sm:text-lg text-ink-soft max-w-2xl mx-auto leading-relaxed text-balance"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8, ease }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollToSection('work')}
            data-cursor="hover"
            className="group relative overflow-hidden rounded-full px-7 h-12 font-display font-semibold text-sm text-void"
          >
            <span className="absolute inset-0 gradient-brand" />
            <span className="absolute inset-0 gradient-brand opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md" />
            <span className="relative z-10 flex items-center gap-2">
              {t.hero.ctaPrimary}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="transition-transform group-hover:translate-x-1">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </button>

          <button
            onClick={() => scrollToSection('build')}
            data-cursor="hover"
            className="rounded-full h-12 px-7 font-display font-semibold text-sm text-ink hairline hover:bg-white/5 transition-colors"
          >
            {t.hero.ctaSecondary}
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <span className="text-[10px] uppercase tracking-[0.35em] text-ink-muted font-display">{t.hero.scroll}</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-ink-muted to-transparent"
        />
      </motion.div>
    </section>
  )
}

/* Reveal a single line with a mask */
function RevealLine({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="line-mask">
      <motion.span
        className="block"
        initial={{ y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ delay, duration: 1, ease }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/* ============================================================
   Orbital Ecosystem — icons travel around the logo
   ============================================================ */
function OrbitalEcosystem({ mouseX, mouseY }: { mouseX: any; mouseY: any }) {
  const containerRef = useRef<HTMLDivElement>(null)

  // Three orbital rings, each with services placed around the ring
  const rings = useMemo(
    () => [
      {
        radius: 150,
        duration: 38,
        direction: 1,
        icons: serviceOrder.slice(0, 4),
        size: 38,
      },
      {
        radius: 230,
        duration: 55,
        direction: -1,
        icons: serviceOrder.slice(4, 7),
        size: 44,
      },
      {
        radius: 320,
        duration: 72,
        direction: 1,
        icons: serviceOrder.slice(7, 9),
        size: 38,
      },
    ],
    []
  )

  const colorMap: Record<string, string> = {
    orange: '#ff8f1c',
    pink: '#ff2a85',
    purple: '#8f26e1',
    blue: '#1c69ff',
    cyan: '#00c3ff',
  }

  return (
    <motion.div
      ref={containerRef}
      style={{ x: useTransform(mouseX, (v) => v * 1.6), y: useTransform(mouseY, (v) => v * 1.6) }}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
      aria-hidden="true"
    >
      {/* Central glow behind logo */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(142,38,225,0.35) 0%, rgba(255,42,133,0.15) 40%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />

      <svg
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        width="780"
        height="780"
        viewBox="-390 -390 780 780"
        style={{ maxWidth: '95vw', maxHeight: '95vw' }}
      >
        {/* Orbit guide rings */}
        {rings.map((ring, i) => (
          <motion.circle
            key={i}
            cx="0"
            cy="0"
            r={ring.radius}
            fill="none"
            stroke="url(#orbit-grad)"
            strokeWidth="0.6"
            strokeDasharray="2 6"
            opacity="0.4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.4 }}
            transition={{ delay: 0.4 + i * 0.15, duration: 1.4, ease }}
          />
        ))}
        <defs>
          <linearGradient id="orbit-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff2a85" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#8f26e1" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#00f2fe" stopOpacity="0.6" />
          </linearGradient>
        </defs>
      </svg>

      {/* Orbiting icons */}
      {rings.map((ring, ringIdx) =>
        ring.icons.map((svc, i) => {
          const total = ring.icons.length
          const startAngle = (i / total) * 360
          return (
            <OrbitIcon
              key={`${ringIdx}-${svc.key}`}
              radius={ring.radius}
              duration={ring.duration}
              direction={ring.direction}
              startAngle={startAngle}
              color={colorMap[svc.color]}
              icon={svc.icon}
              size={ring.size}
              delay={0.6 + ringIdx * 0.2 + i * 0.05}
            />
          )
        })
      )}

      {/* Particle dots — subtle trail feel */}
      {Array.from({ length: 14 }).map((_, i) => {
        const ring = rings[i % 3]
        const angle = (i / 14) * 360
        return (
          <OrbitParticle key={`p-${i}`} radius={ring.radius + (i % 2 ? 8 : -8)} duration={ring.duration * 1.3} direction={ring.direction} startAngle={angle} delay={i * 0.1} />
        )
      })}
    </motion.div>
  )
}

function OrbitIcon({
  radius,
  duration,
  direction,
  startAngle,
  color,
  icon,
  size,
  delay,
}: {
  radius: number
  duration: number
  direction: number
  startAngle: number
  color: string
  icon: string
  size: number
  delay: number
}) {
  const rotate = useMotionValue(0)

  // Drive a rotation then derive x/y
  const x = useTransform(rotate, (r) => Math.cos(((r + startAngle) * Math.PI) / 180) * radius)
  const y = useTransform(rotate, (r) => Math.sin(((r + startAngle) * Math.PI) / 180) * radius)

  // Animate the rotation
  useEffect(() => {
    const controls = animate(rotate, direction * 360, {
      ease: 'linear',
      duration,
      repeat: Infinity,
      delay,
    })
    return () => controls.stop()
  }, [rotate, direction, duration, delay])

  return (
    <motion.div
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: delay + 0.3, duration: 0.6, ease }}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
    >
      <div
        className="grid place-items-center rounded-2xl glass"
        style={{
          width: size,
          height: size,
          color,
          boxShadow: `0 0 24px -6px ${color}99, inset 0 0 12px -4px ${color}55`,
        }}
      >
        <ServiceIcon name={icon} className="w-1/2 h-1/2" strokeWidth={1.7} />
      </div>
    </motion.div>
  )
}

function OrbitParticle({
  radius,
  duration,
  direction,
  startAngle,
  delay,
}: {
  radius: number
  duration: number
  direction: number
  startAngle: number
  delay: number
}) {
  const rotate = useMotionValue(0)
  const x = useTransform(rotate, (r) => Math.cos(((r + startAngle) * Math.PI) / 180) * radius)
  const y = useTransform(rotate, (r) => Math.sin(((r + startAngle) * Math.PI) / 180) * radius)

  useEffect(() => {
    const controls = animate(rotate, direction * 360, {
      ease: 'linear',
      duration,
      repeat: Infinity,
      delay,
    })
    return () => controls.stop()
  }, [rotate, direction, duration, delay])

  return (
    <motion.div
      style={{ x, y }}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-cyan-bright"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.8, 0] }}
      transition={{ delay, duration, repeat: Infinity, ease: 'linear' }}
    />
  )
}
