import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

export default function ScrollReveal({
  children,
  className = '',
  y = 28,
  scale = 1,
  blur = 0,
  delay = 0,
  duration = 0.4,
}) {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.92', 'start 0.3'],
  })

  const start = delay
  const end = Math.min(1, delay + duration)
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1])
  const translateY = useTransform(scrollYProgress, [start, end], [y, 0])
  const scaleValue = useTransform(scrollYProgress, [start, end], [scale, 1])
  const filterValue = useTransform(scrollYProgress, [start, end], (v) => {
    if (!blur) return 'none'
    const px = Math.max(0, (1 - v) * blur)
    return px > 0.05 ? `blur(${px.toFixed(2)}px)` : 'none'
  })

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        opacity,
        y: translateY,
        scale: scale === 1 ? undefined : scaleValue,
        filter: blur ? filterValue : undefined,
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </motion.div>
  )
}
