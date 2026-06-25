import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useLang } from '../lib/LanguageContext'
import { Reveal, RevealWords } from './Reveal'

const ease = [0.22, 1, 0.36, 1] as const

const contact = {
  email: 'hello@elaydigital.com',
  phone: '+212 6 12 34 56 78',
  whatsapp: '+212 6 12 34 56 78',
}

const socialLinks = [
  { label: 'Instagram', href: '#', glyph: 'M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.6 4.8-4.9 4.9-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 3.4a6.4 6.4 0 100 12.8 6.4 6.4 0 000-12.8zm0 10.6a4.2 4.2 0 110-8.4 4.2 4.2 0 010 8.4zm6.6-10.9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z' },
  { label: 'LinkedIn', href: '#', glyph: 'M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.9-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21H9z' },
  { label: 'Behance', href: '#', glyph: 'M22 7h-6V5.5h6V7zM9 12.6c1 0 1.8-.7 1.8-1.8 0-1.1-.8-1.7-1.8-1.7H5.5v3.5H9zm.3 1.8H5.5V18H9c1.2 0 2.2-.5 2.2-1.8 0-1.2-.9-1.8-2-1.8zM2 8h7.5c2.2 0 4 1 4 3.2 0 1.3-.6 2.2-1.7 2.7 1.4.4 2.2 1.5 2.2 3 0 2.5-2 3.6-4.2 3.6H2V8zm16 3.5c-2.2 0-3.9 1.7-3.9 3.8 0 2.2 1.6 3.8 3.9 3.8 1.7 0 2.9-.8 3.4-2.2h-2c-.3.4-.7.6-1.3.6-.9 0-1.5-.5-1.7-1.4h5.2c0-.2 0-.4 0-.6 0-2.3-1.5-4-3.6-4zm0 1.6c.8 0 1.4.5 1.5 1.3h-3.1c.2-.9.7-1.3 1.6-1.3z' },
]

export default function BuildTogether() {
  const { t } = useLang()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yOrb = useTransform(scrollYProgress, [0, 1], [80, -80])
  const scaleTitle = useTransform(scrollYProgress, [0, 0.5], [0.95, 1])

  return (
    <section id="build" ref={ref} className="relative min-h-[100svh] flex flex-col items-center justify-center py-28 sm:py-40 overflow-hidden bg-cinematic">
      {/* Grand cinematic ambient */}
      <motion.div style={{ y: yOrb }} className="orb w-[60vw] h-[60vw] bg-purple/25 top-[-10%] left-[-15%]" />
      <motion.div style={{ y: useTransform(yOrb, (v) => -v) }} className="orb w-[55vw] h-[55vw] bg-pink/20 bottom-[-15%] right-[-15%]" />
      <div className="orb w-[40vw] h-[40vw] bg-cyan/15 top-[40%] left-1/2 -translate-x-1/2" />

      {/* Availability pill */}
      <Reveal>
        <div className="relative z-10 flex items-center gap-2.5 px-4 py-2 rounded-full glass mb-10">
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-2 h-2 rounded-full bg-green-400 glow-cyan"
            style={{ boxShadow: '0 0 12px #34d399' }}
          />
          <span className="text-xs sm:text-sm text-ink-soft font-display">{t.build.available}</span>
        </div>
      </Reveal>

      {/* Grand headline */}
      <motion.div style={{ scale: scaleTitle }} className="relative z-10 text-center px-6 max-w-5xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.4em] text-ink-muted font-display mb-6">
            {t.build.eyebrow}
          </p>
        </Reveal>
        <h2
          className="font-display font-extrabold tracking-tightest leading-[0.95] text-balance"
          style={{ fontSize: 'var(--text-fluid-hero)' }}
        >
          <RevealWords text={t.build.title} delay={0.1} stagger={0.04} />
        </h2>
        <Reveal delay={0.3}>
          <p className="mt-7 text-base sm:text-lg text-ink-soft max-w-2xl mx-auto leading-relaxed text-balance">
            {t.build.subtitle}
          </p>
        </Reveal>
      </motion.div>

      {/* Contact channels — elegant, no form */}
      <Reveal delay={0.35}>
        <div className="relative z-10 mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl w-full px-5">
          <ContactTile
            label={t.build.email}
            value={contact.email}
            href={`mailto:${contact.email}`}
            color="#ff2a85"
            icon="M3 7l9 6 9-6M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7M3 7l9 6"
          />
          <ContactTile
            label={t.build.phone}
            value={contact.phone}
            href={`tel:${contact.phone.replace(/\s/g, '')}`}
            color="#8f26e1"
            icon="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.1-8.7A2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z"
          />
          <ContactTile
            label={t.build.whatsapp}
            value={contact.whatsapp}
            href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}`}
            color="#00c3ff"
            icon="M12 2a10 10 0 00-8.6 15l-1.4 5 5.1-1.3A10 10 0 1012 2zm0 2a8 8 0 11-4.1 14.9l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 0112 4zm-2.5 4c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.3s1 2.7 1.1 2.9c.2.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.8.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.1-1.3-.1-.1-.3-.2-.6-.4-.3-.2-1.6-.8-1.8-.9-.3-.1-.5-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.8-.7-1.4-1.6-1.6-1.9-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-2c-.2-.5-.4-.4-.6-.4h-.5z"
          />
          <ContactTile
            label={t.build.location}
            value={t.build.locationValue}
            href="#"
            color="#ff8f1c"
            icon="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z"
          />
        </div>
      </Reveal>

      {/* Primary CTA */}
      <Reveal delay={0.45}>
        <motion.a
          href={`mailto:${contact.email}`}
          data-cursor="hover"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="group relative overflow-hidden rounded-full mt-12 h-14 px-9 font-display font-semibold text-sm text-void inline-flex items-center gap-2.5 z-10"
        >
          <span className="absolute inset-0 gradient-brand" />
          <span className="absolute inset-0 gradient-brand blur-lg opacity-0 group-hover:opacity-70 transition-opacity duration-500" />
          <span className="relative z-10 flex items-center gap-2.5">
            {t.build.cta}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="transition-transform group-hover:translate-x-1">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </motion.a>
      </Reveal>
    </section>
  )
}

function ContactTile({
  label,
  value,
  href,
  color,
  icon,
}: {
  label: string
  value: string
  href: string
  color: string
  icon: string
}) {
  return (
    <a
      href={href}
      data-cursor="hover"
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="group relative rounded-2xl glass p-5 sm:p-6 hover:bg-white/[0.05] transition-colors overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 100%, ${color}22, transparent 65%)` }}
      />
      <div className="relative z-10">
        <div
          className="grid place-items-center w-10 h-10 rounded-xl mb-4"
          style={{ color, background: `${color}18`, boxShadow: `0 0 20px -8px ${color}99` }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d={icon} />
          </svg>
        </div>
        <p className="text-[10px] uppercase tracking-[0.3em] text-ink-muted font-display mb-1.5">{label}</p>
        <p className="text-ink font-display font-medium text-sm sm:text-base break-words leading-snug">{value}</p>
      </div>
    </a>
  )
}
