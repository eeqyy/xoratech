import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from './constants'

const MOTION_TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  p: motion.p,
  div: motion.div,
}

export default function RevealHeading({
  lines = [],
  as: Tag = 'h2',
  className = '',
  wordClassName = '',
  stagger = 0.07,
  delay = 0,
  once = true,
}) {
  const reduce = useReducedMotion()
  const MotionTag = MOTION_TAGS[Tag] || motion.h2

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  }
  const word = {
    hidden: { y: reduce ? 0 : '115%', opacity: reduce ? 0 : 1 },
    visible: { y: '0%', opacity: 1, transition: { duration: 0.9, ease: EASE } },
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-60px' }}
    >
      {lines.map((line, li) => {
        const words = line.split(' ')
        return (
          <span key={li} className="block">
            <motion.span className="inline-block" variants={container}>
              {words.map((w, wi) => (
                <span
                  key={wi}
                  className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]"
                >
                  <motion.span className={`inline-block will-change-transform ${wordClassName}`} variants={word}>
                    {w}
                    {wi < words.length - 1 ? '\u00A0' : ''}
                  </motion.span>
                </span>
              ))}
            </motion.span>
          </span>
        )
      })}
    </MotionTag>
  )
}
