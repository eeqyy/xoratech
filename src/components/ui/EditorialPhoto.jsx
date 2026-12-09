import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const ASPECTS = {
  portrait: 'aspect-[4/5]',
  tall: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  wide: 'aspect-[16/9]',
  cinema: 'aspect-[21/9]',
  square: 'aspect-square',
}

const RATIO_LABELS = {
  portrait: '4 : 5',
  tall: '3 : 4',
  landscape: '4 : 3',
  wide: '16 : 9',
  cinema: '21 : 9',
  square: '1 : 1',
}

// Bingkai foto editorial dengan scroll-parallax halus ala SUKI.
// Saat `src` diisi (mis. "/images/studio.jpg"), langsung merender foto asli.
// Saat `src` belum diisi, menampilkan placeholder editorial berpalet Xora lengkap dengan arahan foto.
export default function EditorialPhoto({
  src = null,
  alt = '',
  figure = 'FIG. 01',
  caption = '',
  photoHint = 'Tempatkan foto editorial di sini',
  aspect = 'portrait',
  tone = 'cobalt', // 'cobalt' | 'deep' | 'soft'
  dark = false,
  parallaxOffset = 36,
  className = '',
}) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [-parallaxOffset, parallaxOffset])

  const aspectCls = ASPECTS[aspect] || ASPECTS.portrait
  const ratioLabel = RATIO_LABELS[aspect] || '4 : 5'

  const surfaceStyles = {
    cobalt: {
      bg: 'bg-primary',
      border: dark ? 'border-cream/20' : 'border-primary/20',
      text: 'text-cream',
      muted: 'text-cream/65',
      gridColor: '#FFFCFB',
      glow: 'radial-gradient(circle at 78% 22%, rgba(61,240,196,0.22) 0%, transparent 55%), radial-gradient(circle at 20% 85%, rgba(2,15,44,0.55) 0%, transparent 60%)',
      ring: 'border-cream/20',
    },
    deep: {
      bg: 'bg-primary-deep',
      border: dark ? 'border-cream/20' : 'border-primary/20',
      text: 'text-cream',
      muted: 'text-cream/60',
      gridColor: '#3DF0C4',
      glow: 'radial-gradient(circle at 22% 24%, rgba(9,63,180,0.65) 0%, transparent 58%), radial-gradient(circle at 82% 80%, rgba(61,240,196,0.18) 0%, transparent 52%)',
      ring: 'border-cream/15',
    },
    soft: {
      bg: 'bg-[#EEF2FA]',
      border: 'border-primary/15',
      text: 'text-primary',
      muted: 'text-primary/60',
      gridColor: '#093FB4',
      glow: 'radial-gradient(circle at 80% 18%, rgba(9,63,180,0.12) 0%, transparent 55%), radial-gradient(circle at 18% 82%, rgba(61,240,196,0.18) 0%, transparent 55%)',
      ring: 'border-primary/15',
    },
  }

  const s = surfaceStyles[tone] || surfaceStyles.cobalt

  return (
    <figure className={`group ${className}`.trim()}>
      <div
        ref={ref}
        className={`relative w-full overflow-hidden border ${s.border} ${aspectCls}`}
      >
        <motion.div
          style={reduce ? undefined : { y }}
          className="absolute inset-x-0 -top-[12%] h-[124%] w-full will-change-transform"
        >
          {src ? (
            <>
              <img
                src={src}
                alt={alt || caption || photoHint}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              {/* Sentuhan veil biru sangat halus agar seluruh foto menyatu harmonis dengan palet Xora */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-primary/[0.08] mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0"
              />
            </>
          ) : (
            <div className={`relative flex h-full w-full flex-col justify-between p-6 sm:p-8 ${s.bg} ${s.text}`}>
              {/* Subtle atmospheric lighting */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: s.glow }}
              />
              {/* Fine architectural dot matrix */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.14]"
                style={{
                  backgroundImage: `radial-gradient(${s.gridColor} 1px, transparent 1px)`,
                  backgroundSize: '20px 20px',
                }}
              />
              {/* Subtle editorial composition crosshair */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-8 flex items-center justify-center">
                <div className={`h-full w-px opacity-20 ${tone === 'soft' ? 'bg-primary' : 'bg-cream'}`} />
                <div className={`absolute h-px w-full opacity-20 ${tone === 'soft' ? 'bg-primary' : 'bg-cream'}`} />
                <div className={`h-24 w-24 border sm:h-32 sm:w-32 ${s.ring}`} />
              </div>

              {/* Top camera metadata */}
              <div className="relative z-10 flex items-center justify-between pt-[9%] font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="inline-flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 ${tone === 'soft' ? 'bg-primary' : 'bg-pixel'}`} />
                  {figure}
                </span>
                <span className={s.muted}>{ratioLabel}</span>
              </div>

              {/* Center art-direction cue */}
              <div className="relative z-10 mx-auto my-auto max-w-xs text-center">
                <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${s.muted}`}>
                  Placeholder Foto
                </p>
                <p className="mt-2.5 text-sm font-medium leading-relaxed sm:text-base">
                  {photoHint}
                </p>
              </div>

              {/* Bottom corner markers */}
              <div className={`relative z-10 flex items-center justify-between pb-[9%] font-mono text-[10px] uppercase tracking-[0.16em] ${s.muted}`}>
                <span>XORA ARCHIVE</span>
                <span>RAW / EDIT</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {(caption || figure) && (
        <figcaption
          className={`mt-3.5 flex items-baseline justify-between gap-4 border-t pt-2.5 font-mono text-[11px] ${
            dark ? 'border-cream/15 text-cream/60' : 'border-primary/12 text-primary/60'
          }`}
        >
          <span className="tracking-[0.04em]">{caption || photoHint}</span>
          <span className="shrink-0 uppercase tracking-[0.16em] opacity-70">{figure}</span>
        </figcaption>
      )}
    </figure>
  )
}
