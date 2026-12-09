import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

// Ringan & GPU-accelerated: menggantikan SVG feDisplacementMap di atas video
// dengan respons parallax + highlight kursor halus tanpa membebani main thread / GPU.
export default function RippleDistortion({
  children,
  className = '',
}) {
  const reduce = useReducedMotion()
  const wrapRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const glow = glowRef.current
    if (!wrap || !glow || reduce) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) return

    let raf = 0
    let targetX = 50
    let targetY = 50
    let active = false

    const apply = () => {
      raf = 0
      glow.style.setProperty('--rx', `${targetX.toFixed(1)}%`)
      glow.style.setProperty('--ry', `${targetY.toFixed(1)}%`)
      glow.style.opacity = active ? '1' : '0'
    }

    const onMove = (e) => {
      const r = wrap.getBoundingClientRect()
      if (e.clientY < r.top - 120 || e.clientY > r.bottom + 120) {
        if (active) {
          active = false
          if (!raf) raf = requestAnimationFrame(apply)
        }
        return
      }
      targetX = ((e.clientX - r.left) / (r.width || 1)) * 100
      targetY = ((e.clientY - r.top) / (r.height || 1)) * 100
      active = true
      if (!raf) raf = requestAnimationFrame(apply)
    }

    const onLeave = () => {
      active = false
      if (!raf) raf = requestAnimationFrame(apply)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [reduce])

  return (
    <div ref={wrapRef} className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`.trim()}>
      <div className="absolute inset-0">{children}</div>
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(420px at var(--rx, 50%) var(--ry, 50%), rgba(61, 240, 196, 0.14), transparent 70%)',
        }}
      />
    </div>
  )
}
