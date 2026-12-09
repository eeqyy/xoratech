import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { EASE } from '../motion/constants'

export default function LineDraw({ className = '', color = '#FFFCFB' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative flex h-4 items-center ${className}`.trim()}
    >
      <motion.div
        className="h-px w-full"
        style={{
          backgroundColor: color,
          opacity: 0.35,
          transformOrigin: 'left center',
        }}
        initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
        animate={inView || reduce ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.2, ease: EASE }}
      />
      <span
        className="pointer-events-none absolute right-0 h-1.5 w-1.5"
        style={{ backgroundColor: color }}
      />
    </div>
  )
}
