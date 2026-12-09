import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

function ScrubWord({ progress, i, n, children, className = '', trailingSpace }) {
  const from = (i / n) * 0.65
  const to = Math.min(1, from + 0.35)
  const y = useTransform(progress, [from, to], ['115%', '0%'])
  const opacity = useTransform(progress, [from, to], [0, 1])

  return (
    <span className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
      <motion.span className={`inline-block will-change-transform ${className}`} style={{ y, opacity }}>
        {children}
        {trailingSpace ? '\u00A0' : ''}
      </motion.span>
    </span>
  )
}

export default function ScrubHeading({ lines = [], as: Tag = 'h2', className = '', wordClassName = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.88', 'start 0.42'],
  })

  const n = Math.max(1, lines.flatMap((line) => line.split(' ')).length)

  if (reduce) {
    return (
      <Tag ref={ref} className={className}>
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line}
          </span>
        ))}
      </Tag>
    )
  }

  let idx = 0
  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, li) => {
        const words = line.split(' ')
        return (
          <span key={li} className="block">
            {words.map((w, wi) => {
              const current = idx++
              return (
                <ScrubWord
                  key={wi}
                  progress={scrollYProgress}
                  i={current}
                  n={n}
                  className={wordClassName}
                  trailingSpace={wi < words.length - 1}
                >
                  {w}
                </ScrubWord>
              )
            })}
          </span>
        )
      })}
    </Tag>
  )
}
