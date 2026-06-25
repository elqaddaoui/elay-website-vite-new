import { motion } from 'framer-motion'
import { type ReactNode, useRef } from 'react'
import { useInView } from 'framer-motion'

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  once?: boolean
}

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Scroll-triggered reveal wrapper.
 * Fades + translates children into view once.
 */
export function Reveal({ children, delay = 0, y = 28, className = '', once = true }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once, margin: '-12% 0px -12% 0px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.8, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * Reveal text word-by-word for headline-style motion.
 */
export function RevealWords({
  text,
  className = '',
  delay = 0,
  stagger = 0.05,
}: {
  text: string
  className?: string
  delay?: number
  stagger?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const words = text.split(' ')

  return (
    <span ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i} className="line-mask inline-block">
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            animate={inView ? { y: '0%' } : { y: '110%' }}
            transition={{ duration: 0.7, delay: delay + i * stagger, ease }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default Reveal
