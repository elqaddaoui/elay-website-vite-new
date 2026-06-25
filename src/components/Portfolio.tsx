import { useState, useMemo, useEffect, useRef } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useLang } from '../lib/LanguageContext'
import { projects, portfolioCategories, type Project, type PortfolioCategory } from '../lib/data'
import { ProjectArt } from './ProjectArt'
import { Reveal } from './Reveal'

const ease = [0.22, 1, 0.36, 1] as const

export default function Portfolio() {
  const { t, lang } = useLang()
  const [filter, setFilter] = useState<PortfolioCategory | 'all'>('all')

  const filtered = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  )

  return (
    <section id="work" className="relative py-28 sm:py-40 bg-cinematic overflow-hidden">
      <div className="orb w-[45vw] h-[45vw] bg-blue/15 top-[5%] -left-[15%]" />
      <div className="orb w-[40vw] h-[40vw] bg-pink/15 bottom-[10%] -right-[12%]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
            <p className="text-xs uppercase tracking-[0.4em] text-ink-muted font-display mb-5">
              {t.portfolio.eyebrow}
            </p>
            <h2 className="font-display font-bold tracking-tightest leading-tight max-w-3xl text-balance"
                style={{ fontSize: 'var(--text-fluid-section)' }}>
              {t.portfolio.title}
            </h2>
            <p className="mt-5 text-ink-soft max-w-xl text-balance">{t.portfolio.subtitle}</p>
          </div>
        </Reveal>

        {/* Filters */}
        <Reveal delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12 sm:mb-16">
            {portfolioCategories.map((cat) => (
              <FilterPill
                key={cat.key}
                active={filter === cat.key}
                onClick={() => setFilter(cat.key)}
                label={cat.key === 'all' ? t.portfolio.all : t.portfolio.categories[cat.key as PortfolioCategory]}
              />
            ))}
          </div>
        </Reveal>

        {/* Masonry gallery */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5 [column-fill:_balance]">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} lang={lang} label={t.portfolio.viewProject} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

function FilterPill({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      data-cursor="hover"
      className={`relative px-5 h-10 rounded-full text-sm font-display font-medium transition-colors ${
        active ? 'text-void' : 'text-ink-soft hover:text-ink hairline bg-white/[0.03]'
      }`}
    >
      {active && (
        <motion.span
          layoutId="filter-pill"
          className="absolute inset-0 rounded-full gradient-brand"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}
      <span className="relative z-10">{label}</span>
    </button>
  )
}

function ProjectCard({
  project,
  index,
  lang,
  label,
}: {
  project: Project
  index: number
  lang: 'fr' | 'darija'
  label: string
}) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLButtonElement>(null)
  const inView = useInView(ref, { once: true, margin: '-8% 0px' })

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.96 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease }}
      className={`mb-4 sm:mb-5 break-inside-avoid ${project.art.tall ? 'sm:[aspect-ratio:3/4]' : ''}`}
    >
      <button
        ref={ref}
        onClick={() => setOpen(true)}
        data-cursor="view"
        data-cursor-label={label}
        className="group relative block w-full overflow-hidden rounded-3xl hairline"
      >
        {/* Art */}
        <div className={project.art.tall ? 'aspect-[4/5]' : 'aspect-[5/4]'}>
          <ProjectArt
            hueA={project.art.hueA}
            hueB={project.art.hueB}
            hueC={project.art.hueC}
            pattern={project.art.pattern}
            seed={index}
          />
        </div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-void/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />

        {/* Top meta */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <span className="px-3 py-1 rounded-full text-[11px] font-display font-medium glass text-ink-soft">
            {t.portfolio.categories[project.category]}
          </span>
          <span className="text-[11px] font-display text-ink-muted tabular-nums">{project.year}</span>
        </div>

        {/* Bottom content */}
        <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-left">
          <p className="text-[11px] uppercase tracking-[0.3em] text-ink-muted font-display mb-1.5">
            {project.client}
          </p>
          <h3 className="font-display font-semibold text-lg sm:text-xl text-ink leading-tight">
            {project.title[lang]}
          </h3>

          <div className="mt-3 flex items-center gap-2 text-sm text-ink-soft opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-400">
            <span style={{ color: `hsl(${project.art.hueA}, 90%, 65%)` }}>{label}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </div>
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <ProjectViewer
            project={project}
            onClose={() => setOpen(false)}
            onNav={(dir) => {
              const idx = projects.findIndex((p) => p.id === project.id)
              const next = (idx + dir + projects.length) % projects.length
              setOpen(false)
              // Open next after exit
              setTimeout(() => {
                const evt = new CustomEvent('open-project', { detail: projects[next].id })
                window.dispatchEvent(evt)
              }, 250)
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* Full-screen project experience */
function ProjectViewer({
  project,
  onClose,
  onNav,
}: {
  project: Project
  onClose: () => void
  onNav: (dir: number) => void
}) {
  const { t, lang } = useLang()

  useEffect(() => {
    const lenis = (window as any).__lenis
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      lenis?.start()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose, onNav])

  return (
    <motion.div
      className="fixed inset-0 z-[300]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-void/90 backdrop-blur-2xl"
        onClick={onClose}
      />

      {/* Scroll container */}
      <motion.div
        key={project.id}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ duration: 0.6, ease }}
        className="absolute inset-0 overflow-y-auto custom-scroll"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          {/* Close + nav top bar */}
          <div className="flex items-center justify-between mb-8 sticky top-4 z-20">
            <button onClick={onClose} data-cursor="hover"
              className="flex items-center gap-2 px-4 h-10 rounded-full glass-strong text-sm text-ink-soft hover:text-ink transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              {t.portfolio.close}
            </button>
            <div className="flex items-center gap-2">
              <button onClick={() => onNav(-1)} data-cursor="hover"
                className="grid place-items-center w-10 h-10 rounded-full glass-strong text-ink-soft hover:text-ink transition-colors" aria-label={t.portfolio.prev}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 18l-6-6 6-6" /></svg>
              </button>
              <button onClick={() => onNav(1)} data-cursor="hover"
                className="grid place-items-center w-10 h-10 rounded-full glass-strong text-ink-soft hover:text-ink transition-colors" aria-label={t.portfolio.next}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
              </button>
            </div>
          </div>

          {/* Hero image */}
          <motion.div
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease }}
            className="relative aspect-[16/9] sm:aspect-[21/9] rounded-3xl overflow-hidden hairline"
          >
            <ProjectArt hueA={project.art.hueA} hueB={project.art.hueB} hueC={project.art.hueC} pattern={project.art.pattern} />
            <div className="absolute inset-0 bg-gradient-to-t from-void/60 to-transparent" />
          </motion.div>

          {/* Meta + title */}
          <div className="mt-10 grid lg:grid-cols-[1.4fr_1fr] gap-10">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="flex items-center gap-3 mb-5"
              >
                <span className="px-3 py-1 rounded-full text-xs font-display font-medium gradient-brand text-void">
                  {t.portfolio.categories[project.category]}
                </span>
                <span className="text-sm text-ink-muted font-display">{project.client} · {project.year}</span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
                className="font-display font-bold tracking-tightest leading-tight"
                style={{ fontSize: 'var(--text-fluid-display)' }}
              >
                {project.title[lang]}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
                className="mt-5 text-lg text-ink-soft leading-relaxed max-w-xl"
              >
                {project.desc[lang]}
              </motion.p>
            </div>

            {/* Challenge / solution */}
            <div className="grid gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                className="glass rounded-2xl p-6"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-orange font-display mb-3">{t.portfolio.challenge}</p>
                <p className="text-ink-soft leading-relaxed">{project.challenge[lang]}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                className="glass rounded-2xl p-6"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-cyan font-display mb-3">{t.portfolio.solution}</p>
                <p className="text-ink-soft leading-relaxed">{project.solution[lang]}</p>
              </motion.div>
            </div>
          </div>

          {/* Gallery */}
          <div className="mt-14">
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              className="text-xs uppercase tracking-[0.4em] text-ink-muted font-display mb-6"
            >
              {t.portfolio.gallery}
            </motion.p>
            <div className="grid sm:grid-cols-3 gap-4 sm:gap-5">
              {project.gallery.map((g, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1, ease }}
                  className={`relative rounded-2xl overflow-hidden hairline ${i === 0 ? 'sm:col-span-1 aspect-square' : 'aspect-[4/5]'}`}
                >
                  <ProjectArt hueA={g.hueA} hueB={g.hueB} pattern={g.pattern} seed={i + 10} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Prev / Next footer */}
          <div className="mt-16 grid grid-cols-2 gap-4">
            <button onClick={() => onNav(-1)} data-cursor="hover"
              className="group glass rounded-2xl p-5 sm:p-6 text-left hover:bg-white/5 transition-colors">
              <span className="text-xs uppercase tracking-[0.3em] text-ink-muted font-display">{t.portfolio.prev}</span>
            </button>
            <button onClick={() => onNav(1)} data-cursor="hover"
              className="group glass rounded-2xl p-5 sm:p-6 text-right hover:bg-white/5 transition-colors">
              <span className="text-xs uppercase tracking-[0.3em] text-ink-muted font-display">{t.portfolio.next}</span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
