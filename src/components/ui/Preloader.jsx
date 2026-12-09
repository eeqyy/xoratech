import { useEffect, useState } from 'react'
import { animate, useMotionValue } from 'framer-motion'
import PixelOverlay from './PixelOverlay'
import logoWhiteUrl from '../../assets/logo-crop-white.png'

const KEY = 'xora-booted'
// Dipersingkat agar tidak menahan LCP terlalu lama saat kunjungan pertama
const BOOT_MS = 380
const PIXELS = 12

export default function Preloader() {
  const [visible, setVisible] = useState(false)
  const [percent, setPercent] = useState(0)
  const [phase, setPhase] = useState('boot') // 'boot' | 'leaving'
  const overlayP = useMotionValue(0)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || sessionStorage.getItem(KEY)) return

    setVisible(true)
    const t0 = performance.now()
    let raf = 0

    const fallback = window.setTimeout(() => {
      sessionStorage.setItem(KEY, '1')
      setPercent(100)
      setPhase('leaving')
    }, BOOT_MS + 300)

    const finish = (now) => {
      const p = Math.min(1, (now - t0) / BOOT_MS)
      const eased = 1 - Math.pow(1 - p, 2)
      setPercent(Math.round(eased * 100))
      if (p < 1) {
        raf = requestAnimationFrame(finish)
        return
      }
      window.clearTimeout(fallback)
      sessionStorage.setItem(KEY, '1')
      setPhase('leaving')
    }

    raf = requestAnimationFrame(finish)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(fallback)
    }
  }, [])

  useEffect(() => {
    if (phase !== 'leaving') return
    overlayP.set(0.02)
    const controls = animate(overlayP, 1, {
      duration: 0.28,
      ease: [0.76, 0, 0.24, 1],
      onComplete: () => {
        setVisible(false)
      },
    })
    const safety = window.setTimeout(() => {
      setVisible(false)
    }, 800)
    return () => {
      controls.stop()
      window.clearTimeout(safety)
    }
  }, [phase, overlayP])

  if (!visible) return null

  return (
    <>
      {phase === 'boot' ? (
        <div className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-primary text-cream">
          <img
            src={logoWhiteUrl}
            alt=""
            aria-hidden="true"
            className="h-16 w-auto"
            style={{ imageRendering: 'pixelated' }}
          />
          <p className="mt-5 font-pixel text-5xl tracking-[0.12em] text-cream">XORA</p>
          <div className="mt-3 font-mono text-xs tracking-widest text-pixel">
            <p>{percent < 50 ? '> INIT XORA_CORE' : '> READY — LAUNCHING'}</p>
          </div>

          <div className="mt-8 flex gap-1.5" role="presentation">
            {Array.from({ length: PIXELS }).map((_, i) => {
              const filled = percent / 100 >= (i + 1) / PIXELS
              return (
                <span
                  key={i}
                  className={`h-3.5 w-3.5 border-2 transition-colors duration-75 ${
                    filled ? 'border-pixel bg-pixel' : 'border-cream/30 bg-transparent'
                  }`}
                />
              )
            })}
          </div>
        </div>
      ) : (
        <div className="pointer-events-none fixed inset-0 z-[70]">
          <PixelOverlay progress={overlayP} mode="reveal" color="#FFFCFB" cols={20} rows={12} />
        </div>
      )}
    </>
  )
}
