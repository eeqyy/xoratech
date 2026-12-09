import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { scrollToTop } from '../../lib/smooth'
import { EASE } from '../motion/constants'

// Transisi halaman halus & tenang (tanpa kilatan blok pixel menutupi layar)
export default function RouteTransition({ children }) {
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  const lastRef = useRef(pathname)

  useEffect(() => {
    if (lastRef.current === pathname) return
    lastRef.current = pathname
    scrollToTop(true)
  }, [pathname])

  if (reduce) return children

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0.01 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.55, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
