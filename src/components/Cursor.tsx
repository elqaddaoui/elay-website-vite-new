import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * Premium custom cursor with magnetic hover states.
 * Hidden on touch devices. Two layers: outer ring (lags) + inner dot.
 */
export default function Cursor() {
  const [variant, setVariant] = useState<'default' | 'hover' | 'view'>('default')
  const [hidden, setHidden] = useState(true)
  const [label, setLabel] = useState('')

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.5 })
  const dotX = useSpring(x, { stiffness: 900, damping: 40 })
  const dotY = useSpring(y, { stiffness: 900, damping: 40 })

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) {
      setHidden(true)
      return
    }
    setHidden(false)

    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target as HTMLElement
      const interactive = t.closest('a, button, [data-cursor]')
      if (interactive) {
        const cur = (interactive as HTMLElement).dataset.cursor
        const lbl = (interactive as HTMLElement).dataset.cursorLabel || ''
        setVariant(cur === 'view' ? 'view' : 'hover')
        setLabel(lbl)
      } else {
        setVariant('default')
        setLabel('')
      }
    }

    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])

  if (hidden) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: variant === 'view' ? 76 : variant === 'hover' ? 52 : 34,
          height: variant === 'view' ? 76 : variant === 'hover' ? 52 : 34,
          borderColor:
            variant === 'view'
              ? 'rgba(0,242,254,0.9)'
              : variant === 'hover'
                ? 'rgba(255,42,133,0.9)'
                : 'rgba(244,241,251,0.4)',
          backgroundColor:
            variant === 'view' ? 'rgba(0,195,255,0.08)' : 'rgba(255,255,255,0)',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 26 }}
      >
        <div
          className="absolute inset-0 rounded-full border"
          style={{ borderColor: 'currentColor' }}
        />
      </motion.div>

      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full gradient-brand"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: variant === 'default' ? 7 : 0,
          height: variant === 'default' ? 7 : 0,
          opacity: variant === 'default' ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 600, damping: 30 }}
      />

      {/* Label for "view" state */}
      {variant === 'view' && label && (
        <motion.div
          className="fixed top-0 left-0 font-display text-[10px] font-semibold uppercase tracking-[0.25em] text-cyan-bright"
          style={{
            x: ringX,
            y: ringY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.05 }}
        >
          {label}
        </motion.div>
      )}
    </div>
  )
}
