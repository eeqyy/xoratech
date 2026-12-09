import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { scrollToTop } from '../../lib/smooth'
import PixelArrow from './PixelArrow'

export default function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          onClick={() => void scrollToTop(false)}
          aria-label="Kembali ke atas"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.35 }}
          className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center border border-primary/25 bg-cream/90 text-primary backdrop-blur-md transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-cream"
        >
          <PixelArrow direction="u" className="h-3.5 w-3.5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
